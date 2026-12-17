import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";
import {
  getCategory,
  isClosed,
  nextStepFor,
  resolveStatus,
  STATUS_LABELS,
  validateDetails,
  type RegistrationStatus,
} from "@/lib/registration-config";

export const runtime = "nodejs";

const TABLE = "aeis_registrations";

function json(message: string, status: number) {
  return NextResponse.json({ message }, { status });
}

function pick(details: Record<string, unknown>, key: string | undefined) {
  if (!key) return "";
  const value = details[key];
  return typeof value === "string" ? value : "";
}

/** Escape LIKE wildcards so names are matched literally. */
function likeLiteral(value: string) {
  return value.replace(/[\\%_]/g, (c) => `\\${c}`);
}

export async function POST(request: NextRequest) {
  try {
    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const supabaseSecret = process.env.SUPABASE_SECRET_KEY;

    if (!supabaseUrl || !supabaseSecret) {
      console.error("Supabase server environment variables are missing.");
      return json("Registration service is not configured.", 500);
    }

    let body: Record<string, unknown>;
    try {
      body = await request.json();
    } catch {
      return json("Invalid request.", 400);
    }

    // Honeypot: real visitors never fill this hidden field.
    if (typeof body.website_confirm === "string" && body.website_confirm) {
      return json("Registration could not be submitted.", 400);
    }

    const category = getCategory(
      typeof body.registrationType === "string" ? body.registrationType : "",
    );

    if (!category) {
      return json("Please choose what you are registering for.", 400);
    }

    if (isClosed(category)) {
      return json(
        `Registration for ${category.label} has closed. Please contact us if you need help.`,
        410,
      );
    }

    if (body.consent !== true) {
      return json(
        "Please agree to be contacted about this registration.",
        400,
      );
    }

    const { details, error: validationError } = validateDetails(
      category,
      body.details,
    );

    if (!details) {
      return json(validationError ?? "Please check your details.", 400);
    }

    const fullName = pick(details, category.db.name);
    const phone = pick(details, category.db.phone);
    const email = pick(details, category.db.email) || null;
    const organisation = pick(details, category.db.organisation) || null;
    const role = pick(details, category.db.role) || category.db.defaultRole;

    const supabase = createClient(supabaseUrl, supabaseSecret, {
      auth: { autoRefreshToken: false, persistSession: false },
    });

    // Duplicate check. Shared parent/teacher contacts are allowed, so for
    // categories without a required email we match on name + phone instead.
    const duplicateQuery = supabase
      .from(TABLE)
      .select("reference_code")
      .eq("registration_type", category.value)
      .neq("status", "legacy")
      .limit(1);

    const { data: existing, error: duplicateError } = await (email &&
    category.value !== "cbt"
      ? duplicateQuery.eq("email", email)
      : duplicateQuery
          .eq("phone", phone)
          .ilike("full_name", likeLiteral(fullName)));

    if (duplicateError) {
      console.error("Registration duplicate check error:", duplicateError);
      return json("Unable to save your registration. Please try again.", 500);
    }

    if (existing && existing.length > 0) {
      return json(
        `A registration for ${category.label} already exists with these details (reference ${existing[0].reference_code}). Please contact us if you need to make changes.`,
        409,
      );
    }

    let status: RegistrationStatus = resolveStatus(category, details);

    if (category.capacity) {
      const { count, error: countError } = await supabase
        .from(TABLE)
        .select("reference_code", { count: "exact", head: true })
        .eq("registration_type", category.value)
        .in("status", ["pending", "registered", "confirmed"]);

      if (countError) {
        console.error("Registration capacity check error:", countError);
        return json("Unable to save your registration. Please try again.", 500);
      }

      if ((count ?? 0) >= category.capacity) status = "waitlisted";
    }

    const referenceCode = `AEIS27-${category.code}-${crypto
      .randomUUID()
      .replace(/-/g, "")
      .slice(0, 6)
      .toUpperCase()}`;

    const { error } = await supabase.from(TABLE).insert({
      full_name: fullName,
      email,
      phone,
      organisation,
      role,
      registration_type: category.value,
      reference_code: referenceCode,
      status,
      details,
    });

    if (error) {
      if (error.code === "23505") {
        return json(
          `A registration for ${category.label} already exists with these details. Please contact us if you need to make changes.`,
          409,
        );
      }

      if (error.code === "42703" || error.code === "PGRST204") {
        console.error(
          "Registration table is missing new columns. Run supabase/migrations/20261216_registration_categories.sql.",
          error,
        );
      } else {
        console.error("Registration database error:", error);
      }

      return json("Unable to save your registration. Please try again.", 500);
    }

    return NextResponse.json(
      {
        message: "Registration submitted successfully.",
        referenceCode,
        status,
        statusLabel: STATUS_LABELS[status],
        nextStep: nextStepFor(category, status),
        category: category.label,
      },
      { status: 201 },
    );
  } catch (error) {
    console.error("Registration API error:", error);
    return json("Something went wrong. Please try again.", 500);
  }
}
