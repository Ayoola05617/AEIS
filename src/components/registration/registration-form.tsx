"use client";

import { useMemo, useState } from "react";
import {
  AlertCircle,
  ArrowRight,
  CalendarClock,
  CheckCircle2,
  Clock,
  Copy,
  Mail,
  Phone,
  Plus,
  Trash2,
} from "lucide-react";
import {
  CATEGORIES,
  CATEGORY_GROUPS,
  EVENT,
  getCategory,
  isClosed,
  isGroup,
  isVisible,
  maxLengthFor,
  type Category,
  type Field,
  type Group,
  type RegistrationStatus,
  type Scope,
} from "@/lib/registration-config";

type Item = Record<string, string>;
type Values = Record<string, string | Item[]>;

type Result = {
  referenceCode: string;
  status: RegistrationStatus;
  statusLabel: string;
  nextStep: string;
  category: string;
};

const inputClass =
  "w-full rounded-xl border border-slate-200 bg-[#F7F5EE] px-4 py-3.5 text-sm text-[#10251F] outline-none transition focus:border-[#D1A45D] focus:bg-white";

function emptyItem(group: Group): Item {
  return Object.fromEntries(group.fields.map((f) => [f.name, ""]));
}

function initialValues(category: Category): Values {
  const values: Values = {};
  for (const section of category.sections) {
    for (const field of section.fields) {
      if (isGroup(field)) {
        values[field.name] = Array.from({ length: field.initial }, () =>
          emptyItem(field),
        );
      } else {
        values[field.name] = "";
      }
    }
  }
  return values;
}

export default function RegistrationForm({
  initialType,
}: {
  initialType?: string;
}) {
  const [type, setType] = useState(getCategory(initialType)?.value ?? "");
  const category = getCategory(type);

  const [values, setValues] = useState<Values>(() =>
    category ? initialValues(category) : {},
  );
  const [consent, setConsent] = useState(false);
  const [honeypot, setHoneypot] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [result, setResult] = useState<Result | null>(null);
  const [copied, setCopied] = useState(false);

  const closed = useMemo(() => (category ? isClosed(category) : false), [category]);

  function selectType(next: string) {
    const nextCategory = getCategory(next);
    setType(next);
    setValues(nextCategory ? initialValues(nextCategory) : {});
    setErrorMessage("");
    setResult(null);
    setConsent(false);

    const url = new URL(window.location.href);
    if (next) url.searchParams.set("type", next);
    else url.searchParams.delete("type");
    window.history.replaceState(null, "", url);
  }

  function setField(name: string, value: string) {
    setValues((prev) => ({ ...prev, [name]: value }));
  }

  function setItemField(group: string, index: number, name: string, value: string) {
    setValues((prev) => {
      const items = [...((prev[group] as Item[]) ?? [])];
      items[index] = { ...items[index], [name]: value };
      return { ...prev, [group]: items };
    });
  }

  function addItem(group: Group) {
    setValues((prev) => ({
      ...prev,
      [group.name]: [...((prev[group.name] as Item[]) ?? []), emptyItem(group)],
    }));
  }

  function removeItem(group: Group, index: number) {
    setValues((prev) => ({
      ...prev,
      [group.name]: ((prev[group.name] as Item[]) ?? []).filter(
        (_, i) => i !== index,
      ),
    }));
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!category) return;

    setIsSubmitting(true);
    setErrorMessage("");

    try {
      const response = await fetch("/api/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          registrationType: category.value,
          details: values,
          consent,
          website_confirm: honeypot,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Registration failed. Please try again.");
      }

      setResult(data as Result);
      window.scrollTo({ top: 0, behavior: "smooth" });
    } catch (error) {
      setErrorMessage(
        error instanceof Error ? error.message : "Something went wrong. Please try again.",
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  if (result) {
    return (
      <Confirmation
        result={result}
        copied={copied}
        onCopy={() => {
          navigator.clipboard.writeText(result.referenceCode);
          setCopied(true);
        }}
        onAnother={() => {
          setResult(null);
          setCopied(false);
          selectType("");
        }}
      />
    );
  }

  return (
    <div className="rounded-4xl border border-slate-200 bg-white p-6 shadow-xl shadow-slate-200/40 md:p-10">
      {/* Category dropdown */}
      <label htmlFor="registration-type" className="block text-sm font-extrabold text-[#10251F]">
        What are you registering for?
      </label>
      <select
        id="registration-type"
        value={type}
        onChange={(e) => selectType(e.target.value)}
        className={`${inputClass} mt-3 text-base font-semibold`}
      >
        <option value="">Select a registration type…</option>
        {CATEGORY_GROUPS.map((group) => (
          <optgroup key={group} label={group}>
            {CATEGORIES.filter((c) => c.group === group).map((c) => (
              <option key={c.value} value={c.value}>
                {c.label}
                {c.fee ? ` (${c.fee.split(" · ")[0]})` : ""}
              </option>
            ))}
          </optgroup>
        ))}
      </select>

      {!category && (
        <p className="mt-4 text-sm leading-7 text-slate-500">
          Choose an option above to see the relevant form. Competition
          deadlines and fees are shown before you fill anything in.
        </p>
      )}

      {category && (
        <>
          <CategoryInfo category={category} closed={closed} />

          {closed ? (
            <div className="mt-8 rounded-2xl border border-red-200 bg-red-50 p-5 text-sm leading-7 text-red-700">
              Registration for {category.label} closed on{" "}
              {category.keyInfo?.find((k) => k.label === "Registration closes")?.value}.
              Please contact us at{" "}
              <a className="font-bold underline" href={`mailto:${EVENT.email}`}>
                {EVENT.email}
              </a>{" "}
              or {EVENT.phone} if you need help.
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="mt-8 space-y-10">
              {category.sections.map((section) => (
                <fieldset key={section.title} className="space-y-5">
                  <legend className="mb-1 w-full border-b border-slate-100 pb-3">
                    <span className="block text-lg font-extrabold text-[#10251F]">
                      {section.title}
                    </span>
                    {section.description && (
                      <span className="mt-1 block text-sm text-slate-500">
                        {section.description}
                      </span>
                    )}
                  </legend>

                  <div className="grid gap-5 sm:grid-cols-2">
                    {section.fields.map((field) =>
                      isGroup(field) ? (
                        <GroupInput
                          key={field.name}
                          group={field}
                          items={(values[field.name] as Item[]) ?? []}
                          onChange={(index, name, value) =>
                            setItemField(field.name, index, name, value)
                          }
                          onAdd={() => addItem(field)}
                          onRemove={(index) => removeItem(field, index)}
                        />
                      ) : (
                        <FieldInput
                          key={field.name}
                          field={field}
                          scope={values}
                          id={field.name}
                          value={(values[field.name] as string) ?? ""}
                          onChange={(value) => setField(field.name, value)}
                        />
                      ),
                    )}
                  </div>
                </fieldset>
              ))}

              {/* Honeypot (hidden from people, catches bots) */}
              <div aria-hidden="true" className="absolute left-[-9999px] h-0 overflow-hidden">
                <label>
                  Leave this empty
                  <input
                    tabIndex={-1}
                    autoComplete="off"
                    value={honeypot}
                    onChange={(e) => setHoneypot(e.target.value)}
                  />
                </label>
              </div>

              <label className="flex items-start gap-3 rounded-xl bg-[#F7F5EE] p-4 text-sm leading-6 text-slate-600">
                <input
                  type="checkbox"
                  required
                  checked={consent}
                  onChange={(e) => setConsent(e.target.checked)}
                  className="mt-1 h-4 w-4 shrink-0 accent-[#10251F]"
                />
                I agree that Tech2Grassroots Africa may use these details to
                contact me about this AEIS 2027 registration.
              </label>

              {errorMessage && (
                <div
                  role="alert"
                  className="flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700"
                >
                  <AlertCircle size={18} className="mt-0.5 shrink-0" />
                  {errorMessage}
                </div>
              )}

              <button
                type="submit"
                disabled={isSubmitting}
                className="group flex w-full items-center justify-center gap-3 rounded-md bg-[#10251F] px-7 py-4 font-bold text-white transition hover:bg-[#D1A45D] hover:text-[#10251F] disabled:cursor-not-allowed disabled:opacity-60"
              >
                {isSubmitting ? "Submitting…" : "Submit registration"}
                {!isSubmitting && (
                  <ArrowRight size={19} className="transition-transform group-hover:translate-x-1" />
                )}
              </button>
            </form>
          )}
        </>
      )}
    </div>
  );
}

function CategoryInfo({ category, closed }: { category: Category; closed: boolean }) {
  return (
    <div className="mt-8 rounded-2xl border border-[#D1A45D]/40 bg-[#D1A45D]/10 p-5 md:p-6">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h2 className="text-xl font-extrabold text-[#10251F]">{category.label}</h2>
          <p className="mt-1 text-sm leading-6 text-slate-600">{category.summary}</p>
        </div>
        {category.closes && (
          <span
            className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-bold ${
              closed ? "bg-red-100 text-red-700" : "bg-[#10251F] text-[#D1A45D]"
            }`}
          >
            <CalendarClock size={14} />
            {closed ? "Registration closed" : "Registration open"}
          </span>
        )}
      </div>

      {category.keyInfo && (
        <dl className="mt-5 grid gap-x-6 gap-y-3 sm:grid-cols-2">
          {category.keyInfo.map((info) => (
            <div key={info.label} className="border-l-2 border-[#D1A45D] pl-3">
              <dt className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                {info.label}
              </dt>
              <dd className="mt-0.5 text-sm font-bold text-[#10251F]">{info.value}</dd>
            </div>
          ))}
        </dl>
      )}

      {category.notes && (
        <ul className="mt-5 space-y-1.5 text-sm leading-6 text-slate-600">
          {category.notes.map((note) => (
            <li key={note} className="flex gap-2">
              <span className="mt-2.5 h-1 w-1 shrink-0 rounded-full bg-[#10251F]" />
              {note}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

function FieldInput({
  field,
  scope,
  id,
  value,
  onChange,
}: {
  field: Field;
  scope: Scope;
  id: string;
  value: string;
  onChange: (value: string) => void;
}) {
  if (!isVisible(field, scope)) return null;

  const wide = field.type === "textarea" || field.type === "radio" || field.type === "checkbox";
  const wrapper = wide ? "sm:col-span-2" : "";
  const helpId = field.help ? `${id}-help` : undefined;

  if (field.type === "checkbox") {
    return (
      <div className={wrapper}>
        <label htmlFor={id} className="flex items-start gap-3 text-sm font-semibold text-[#10251F]">
          <input
            id={id}
            type="checkbox"
            required={field.required}
            checked={value === "yes"}
            onChange={(e) => onChange(e.target.checked ? "yes" : "")}
            className="mt-0.5 h-4 w-4 shrink-0 accent-[#10251F]"
          />
          {field.label}
        </label>
        {field.help && <p id={helpId} className="mt-1 pl-7 text-xs text-slate-500">{field.help}</p>}
      </div>
    );
  }

  const label = (
    <span className="mb-2 block text-sm font-bold text-[#10251F]">
      {field.label}
      {!field.required && <span className="ml-1 font-normal text-slate-400">(optional)</span>}
    </span>
  );

  if (field.type === "radio") {
    return (
      <fieldset className={wrapper}>
        <legend>{label}</legend>
        <div className="flex flex-wrap gap-3">
          {field.options?.map((option) => (
            <label
              key={option.value}
              className={`flex cursor-pointer items-center gap-2 rounded-xl border px-4 py-3 text-sm font-semibold transition ${
                value === option.value
                  ? "border-[#D1A45D] bg-[#D1A45D]/10 text-[#10251F]"
                  : "border-slate-200 bg-[#F7F5EE] text-slate-600"
              }`}
            >
              <input
                type="radio"
                name={id}
                value={option.value}
                required={field.required}
                checked={value === option.value}
                onChange={() => onChange(option.value)}
                className="accent-[#10251F]"
              />
              {option.label}
            </label>
          ))}
        </div>
        {field.help && <p className="mt-2 text-xs text-slate-500">{field.help}</p>}
      </fieldset>
    );
  }

  return (
    <div className={wrapper}>
      <label htmlFor={id}>{label}</label>
      {field.type === "textarea" ? (
        <textarea
          id={id}
          required={field.required}
          maxLength={maxLengthFor(field)}
          rows={4}
          value={value}
          placeholder={field.placeholder}
          aria-describedby={helpId}
          onChange={(e) => onChange(e.target.value)}
          className={inputClass}
        />
      ) : field.type === "select" ? (
        <select
          id={id}
          required={field.required}
          value={value}
          aria-describedby={helpId}
          onChange={(e) => onChange(e.target.value)}
          className={inputClass}
        >
          <option value="">Select…</option>
          {field.options?.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      ) : (
        <input
          id={id}
          type={field.type === "url" ? "text" : field.type}
          inputMode={field.type === "url" ? "url" : undefined}
          required={field.required}
          maxLength={maxLengthFor(field)}
          value={value}
          placeholder={field.placeholder ?? (field.type === "tel" ? "+234…" : undefined)}
          aria-describedby={helpId}
          autoComplete={field.type === "email" ? "email" : field.type === "tel" ? "tel" : undefined}
          onChange={(e) => onChange(e.target.value)}
          className={inputClass}
        />
      )}
      {field.help && (
        <p id={helpId} className="mt-1.5 text-xs text-slate-500">
          {field.help}
        </p>
      )}
    </div>
  );
}

function GroupInput({
  group,
  items,
  onChange,
  onAdd,
  onRemove,
}: {
  group: Group;
  items: Item[];
  onChange: (index: number, name: string, value: string) => void;
  onAdd: () => void;
  onRemove: (index: number) => void;
}) {
  return (
    <div className="space-y-4 sm:col-span-2">
      {group.help && <p className="text-sm text-slate-500">{group.help}</p>}

      {items.map((item, index) => (
        <div key={index} className="rounded-2xl border border-slate-200 p-4 md:p-5">
          <div className="mb-4 flex items-center justify-between">
            <p className="text-sm font-extrabold text-[#10251F]">
              {group.itemLabel} {index + 1}
            </p>
            {items.length > group.min && (
              <button
                type="button"
                onClick={() => onRemove(index)}
                className="inline-flex items-center gap-1 text-xs font-semibold text-slate-500 hover:text-red-600"
              >
                <Trash2 size={14} /> Remove
              </button>
            )}
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {group.fields.map((field) => (
              <FieldInput
                key={field.name}
                field={field}
                scope={item}
                id={`${group.name}-${index}-${field.name}`}
                value={item[field.name] ?? ""}
                onChange={(value) => onChange(index, field.name, value)}
              />
            ))}
          </div>
        </div>
      ))}

      {items.length < group.max && (
        <button
          type="button"
          onClick={onAdd}
          className="inline-flex items-center gap-2 rounded-md border border-[#10251F]/20 px-4 py-2.5 text-sm font-bold text-[#10251F] transition hover:border-[#D1A45D] hover:bg-[#D1A45D]/10"
        >
          <Plus size={16} /> Add {group.itemLabel.toLowerCase()} ({items.length}/{group.max})
        </button>
      )}
    </div>
  );
}

function Confirmation({
  result,
  copied,
  onCopy,
  onAnother,
}: {
  result: Result;
  copied: boolean;
  onCopy: () => void;
  onAnother: () => void;
}) {
  const isPending = result.status === "pending" || result.status === "waitlisted";

  return (
    <div className="rounded-4xl border border-slate-200 bg-white p-6 text-center shadow-xl shadow-slate-200/40 md:p-12">
      <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-[#D1A45D]/15 text-[#10251F]">
        {isPending ? <Clock size={40} /> : <CheckCircle2 size={42} />}
      </div>

      <p className="mt-6 text-xs font-bold uppercase tracking-[3px] text-[#10251F]">
        Registration received
      </p>
      <h2 className="mt-3 text-3xl font-extrabold text-[#10251F]">{result.category}</h2>

      <span
        className={`mt-4 inline-block rounded-full px-4 py-1.5 text-xs font-bold ${
          isPending ? "bg-amber-100 text-amber-800" : "bg-[#10251F] text-[#D1A45D]"
        }`}
      >
        Status: {result.statusLabel}
      </span>

      <div className="mx-auto mt-8 max-w-md rounded-2xl border border-[#10251F]/10 bg-[#F7F5EE] p-5">
        <p className="text-xs font-bold uppercase tracking-widest text-slate-500">
          Your registration reference
        </p>
        <p className="mt-2 text-2xl font-extrabold tracking-wider text-[#10251F]">
          {result.referenceCode}
        </p>
        <button
          type="button"
          onClick={onCopy}
          className="mt-3 inline-flex items-center gap-2 text-sm font-semibold text-[#10251F] hover:text-[#D1A45D]"
        >
          <Copy size={15} /> {copied ? "Copied" : "Copy reference"}
        </button>
        <p className="mt-2 text-xs leading-6 text-slate-500">
          Keep this reference. Please quote it in any enquiry or payment.
        </p>
      </div>

      <div className="mx-auto mt-6 max-w-md rounded-2xl border border-[#D1A45D]/40 bg-[#D1A45D]/10 p-5 text-left">
        <p className="text-xs font-bold uppercase tracking-widest text-[#10251F]">Next step</p>
        <p className="mt-2 text-sm leading-7 text-slate-700">{result.nextStep}</p>
      </div>

      <div className="mx-auto mt-6 flex max-w-md flex-col items-center gap-2 text-sm text-slate-600">
        <p>Questions? Contact us:</p>
        <a href={EVENT.phoneHref} className="inline-flex items-center gap-2 font-semibold text-[#10251F]">
          <Phone size={15} /> {EVENT.phone}
        </a>
        <a href={`mailto:${EVENT.email}`} className="inline-flex items-center gap-2 font-semibold text-[#10251F]">
          <Mail size={15} /> {EVENT.email}
        </a>
      </div>

      <button
        type="button"
        onClick={onAnother}
        className="mt-8 text-sm font-bold text-[#10251F] underline underline-offset-4 hover:text-[#D1A45D]"
      >
        Submit another registration
      </button>
    </div>
  );
}
