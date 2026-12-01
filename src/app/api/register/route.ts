
import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";

export const runtime = "nodejs";

const allowedTypes = [
  "summit",
  "digital-competition",
  "school-hackathon",
  "educators",
  "exhibition",
  "institution",
  "partnership",
];

const allowedRoles = [
  "student",
  "teacher",
  "school-admin",
  "lecturer",
  "business",
  "government",
  "other",
];

export async function POST(request: NextRequest) {
  try {
    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const supabaseSecret = process.env.SUPABASE_SECRET_KEY;

    if (!supabaseUrl || !supabaseSecret) {
      console.error("Supabase server environment variables are missing.");

      return NextResponse.json(
        { message: "Registration service is not configured." },
        { status: 500 },
      );
    }

    const body = await request.json();

    const fullName =
      typeof body.fullName === "string" ? body.fullName.trim() : "";

    const email =
      typeof body.email === "string" ? body.email.trim().toLowerCase() : "";

    const phone =
      typeof body.phone === "string" ? body.phone.trim() : "";

    const organisation =
      typeof body.organisation === "string"
        ? body.organisation.trim()
        : "";

    const role = typeof body.role === "string" ? body.role : "";

    const registrationType =
      typeof body.registrationType === "string"
        ? body.registrationType
        : "";

    if (!fullName || !email || !phone || !role || !registrationType) {
      return NextResponse.json(
        { message: "Please complete all required fields." },
        { status: 400 },
      );
    }

    if (fullName.length > 120 || email.length > 254 || phone.length > 30) {
      return NextResponse.json(
        { message: "One or more fields exceed the allowed length." },
        { status: 400 },
      );
    }

    if (organisation.length > 150) {
      return NextResponse.json(
        { message: "Organisation name is too long." },
        { status: 400 },
      );
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email)) {
      return NextResponse.json(
        { message: "Please provide a valid email address." },
        { status: 400 },
      );
    }

    if (!allowedTypes.includes(registrationType)) {
      return NextResponse.json(
        { message: "Invalid registration category." },
        { status: 400 },
      );
    }

    if (!allowedRoles.includes(role)) {
      return NextResponse.json(
        { message: "Please select a valid participant role." },
        { status: 400 },
      );
    }

    const supabase = createClient(supabaseUrl, supabaseSecret, {
      auth: {
        autoRefreshToken: false,
        persistSession: false,
      },
    });

    const referenceCode = `AEIS-2027-${crypto.randomUUID()
  .replace(/-/g, "")
  .slice(0, 6)
  .toUpperCase()}`;

const { error } = await supabase
  .from("aeis_registrations")
  .insert({
    full_name: fullName,
    email,
    phone,
    organisation: organisation || null,
    role,
    registration_type: registrationType,
    reference_code: referenceCode,
  });

    if (error) {
  // PostgreSQL unique constraint violation
  if (error.code === "23505") {
    return NextResponse.json(
      {
        message:
          "You have already registered for this category using this email address. Please choose another category if you wish to participate in something else.",
      },
      { status: 409 },
    );
  }

  console.error("Registration database error:", error);

  return NextResponse.json(
    { message: "Unable to save your registration. Please try again." },
    { status: 500 },
  );
}

    return NextResponse.json(
  {
    message: "Registration submitted successfully.",
    referenceCode,
  },
  { status: 201 },
);
  } catch (error) {
    console.error("Registration API error:", error);

    return NextResponse.json(
      { message: "Something went wrong. Please try again." },
      { status: 400 },
    );
  }
}
