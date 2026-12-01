"use client";

import { useState } from "react";
import {
  ArrowRight,
  CheckCircle2,
  ClipboardList,
  GraduationCap,
  Handshake,
  School,
  Users,
  BriefcaseBusiness,
} from "lucide-react";

const registrationTypes = [
  {
    value: "summit",
    title: "General Summit Attendee",
    description: "Attend the summit and participate in the conversations.",
    fee: "Free",
    icon: Users,
  },
  {
    value: "digital-competition",
    title: "Digital Technology Competition",
    description: "Register as an individual participant in the competition.",
    fee: "To be confirmed",
    icon: ClipboardList,
  },
  {
    value: "school-hackathon",
    title: "Future Tech School Hackathon",
    description: "Register your school team for the innovation challenge.",
    fee: "To be confirmed",
    icon: School,
  },
  {
    value: "educators",
    title: "Educators Workshop",
    description: "Join the AI and digital innovation learning experience.",
    fee: "To be confirmed",
    icon: GraduationCap,
  },
  {
    value: "exhibition",
    title: "School Exhibition",
    description: "Express interest in showcasing your school's innovations.",
    fee: "To be confirmed",
    icon: BriefcaseBusiness,
  },
  {
    value: "institution",
    title: "Institutional Participation",
    description: "Register your institution's interest in participating.",
    fee: "To be confirmed",
    icon: BuildingIcon,
  },
  {
    value: "partnership",
    title: "Innovation Lab Partnership",
    description: "Explore collaboration and innovation lab opportunities.",
    fee: "Let's discuss",
    icon: Handshake,
  },
];

function BuildingIcon({ size = 24 }: { size?: number }) {
  return <School size={size} />;
}

export default function Registration() {
  const [selectedType, setSelectedType] = useState("summit");
  
const [submitted, setSubmitted] = useState(false);
const [isSubmitting, setIsSubmitting] = useState(false);
const [errorMessage, setErrorMessage] = useState("");
const [referenceCode, setReferenceCode] = useState("");

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    organisation: "",
    role: "",
  });

  

  const selectedRegistration = registrationTypes.find(
    (item) => item.value === selectedType,
  );

  function handleChange(
    event: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>,
  ) {
    setFormData({
      ...formData,
      [event.target.name]: event.target.value,
    });
  }

  async function handleSubmit(
  event: React.FormEvent<HTMLFormElement>,
) {
  event.preventDefault();

  setIsSubmitting(true);
  setErrorMessage("");

  try {
    const response = await fetch("/api/register", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        ...formData,
        registrationType: selectedType,
      }),
    });

    const result = await response.json();

    if (!response.ok) {
      throw new Error(
        result.message || "Registration failed. Please try again.",
      );
    }

    setReferenceCode(result.referenceCode);
setSubmitted(true);

    setFormData({
      fullName: "",
      email: "",
      phone: "",
      organisation: "",
      role: "",
    });
  } catch (error) {
    setErrorMessage(
      error instanceof Error
        ? error.message
        : "Something went wrong. Please try again.",
    );
  } finally {
    setIsSubmitting(false);
  }
}

  return (
    <section
      id="register"
      className="relative overflow-hidden bg-[#F7F5EE] py-24 md:py-32"
    >
      <div className="mx-auto max-w-360 px-5 md:px-10 lg:px-16">
        <div className="mx-auto mb-10 max-w-3xl text-center">
          <div className="mb-6 inline-flex items-center gap-2 border-l-2 border-[#D1A45D] pl-3">
            <ClipboardList size={15} className="text-[#10251F]" />
            <span className="text-[10px] font-bold uppercase tracking-[2px] text-[#10251F]">
              Be Part of the Experience
            </span>
          </div>

          <h2 className="text-4xl font-extrabold leading-tight tracking-tight text-[#10251F] md:text-5xl">
            Register for
            <span className="text-[#D1A45D]"> AEIS 2027.</span>
          </h2>

          <p className="mt-4 text-base leading-7 text-slate-600">
            Choose how you would like to participate in the Africa Education
            Innovation Summit 2027. Complete the registration details below
            to express your interest.
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
          <div>
            <h3 className="mb-5 text-xl font-extrabold text-[#10251F]">
              Select your participation category
            </h3>

            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
              {registrationTypes.map((item) => {
                const Icon = item.icon;
                const isSelected = selectedType === item.value;

                return (
                  <button
                    type="button"
                    key={item.value}
                    onClick={() => setSelectedType(item.value)}
                    className={`flex w-full items-start gap-3 rounded-2xl border p-4 text-left transition ${
                      isSelected
                        ? "border-[#D1A45D] bg-[#D1A45D]/10"
                        : "border-slate-200 bg-white hover:border-[#D1A45D]/60"
                    }`}
                  >
                    <div
                      className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${
                        isSelected
                          ? "bg-[#D1A45D] text-white"
                          : "bg-slate-100 text-[#10251F]"
                      }`}
                    >
                      <Icon size={21} />
                    </div>

                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <h4 className="text-sm font-extrabold text-[#10251F]">
                          {item.title}
                        </h4>
                        <span className="text-xs font-bold text-[#10251F]">
                          {item.fee}
                        </span>
                      </div>

                      <p className="mt-2 text-xs leading-6 text-slate-500">
                        {item.description}
                      </p>
                    </div>

                    {isSelected && (
                      <CheckCircle2
                        size={19}
                        className="shrink-0 text-[#10251F]"
                      />
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="rounded-4xl border border-slate-200 bg-white p-6 shadow-xl shadow-slate-200/40 md:p-8">
            

{submitted ? (
  <div className="py-14 text-center">
    <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-[#D1A45D]/15 text-[#10251F]">
      <CheckCircle2 size={42} />
    </div>

    <p className="mt-8 text-xs font-bold uppercase tracking-[3px] text-[#10251F]">
      Registration Received
    </p>

    <h3 className="mt-4 text-3xl font-extrabold text-[#10251F]">
      You&apos;re on the list!
    </h3>

    <p className="mx-auto mt-5 max-w-md text-sm leading-8 text-slate-500">
      Thank you for registering for the Africa Education Innovation
      Summit 2027. We&apos;re excited to have you join us as we explore
      new possibilities for education, technology and innovation
      across Africa.
    </p>

    <div className="mx-auto mt-8 max-w-sm rounded-2xl border border-[#D1A45D]/30 bg-[#D1A45D]/10 p-5">
      <p className="text-xs font-semibold uppercase tracking-widest text-slate-500">
        Your selected category
      </p>

      <p className="mt-2 font-bold text-[#10251F]">
        {selectedRegistration?.title}
      </p>

      <p className="mt-4 text-xs leading-6 text-slate-500">
        Your registration has been received. Further information
        about your participation will be communicated through
        the official event channels.
      </p>
    </div>

    <p className="mt-8 text-sm font-medium text-[#10251F]">
      We look forward to welcoming you!
    </p>

    <p className="mt-2 text-xs font-bold uppercase tracking-[2px] text-[#10251F]">
      AEIS 2027 · Ilorin, Nigeria
    </p>
    <div className="mx-auto mt-8 max-w-sm rounded-2xl border border-[#10251F]/10 bg-[#F7F5EE] p-5">
  <p className="text-xs font-bold uppercase tracking-widest text-slate-500">
    Your registration reference
  </p>

  <p className="mt-3 text-xl font-extrabold tracking-wider text-[#10251F]">
    {referenceCode}
  </p>

  <button
    type="button"
    onClick={() => navigator.clipboard.writeText(referenceCode)}
    className="mt-4 text-sm font-semibold text-[#10251F] transition hover:text-[#D1A45D]"
  >
    Copy reference number
  </button>

  <p className="mt-3 text-xs leading-6 text-slate-500">
    Please keep this reference number. You may need it when making
    enquiries about your registration.
  </p>
</div>
  </div>
) : (
              <>
                <div className="mb-8 border-b border-slate-100 pb-6">
                  <p className="text-xs font-bold uppercase tracking-[2px] text-[#10251F]">
                    Registration Details
                  </p>

                  <h3 className="mt-3 text-2xl font-extrabold text-[#10251F]">
                    Complete your information
                  </h3>

                  <p className="mt-2 text-sm text-slate-500">
                    Selected category:{" "}
                    <span className="font-bold text-[#10251F]">
                      {selectedRegistration?.title}
                    </span>
                  </p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-5">
                  <div>
                    <label className="mb-2 block text-sm font-bold text-[#10251F]">
                      Full Name
                    </label>
                    <input
                      required
                      name="fullName"
                      value={formData.fullName}
                      onChange={handleChange}
                      placeholder="Enter your full name"
                      className="w-full rounded-xl border border-slate-200 bg-[#F7F5EE] px-4 py-4 text-sm outline-none transition focus:border-[#D1A45D] focus:bg-white"
                    />
                  </div>

                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label className="mb-2 block text-sm font-bold text-[#10251F]">
                        Email Address
                      </label>
                      <input
                        required
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="you@example.com"
                        className="w-full rounded-xl border border-slate-200 bg-[#F7F5EE] px-4 py-4 text-sm outline-none transition focus:border-[#D1A45D] focus:bg-white"
                      />
                    </div>

                    <div>
                      <label className="mb-2 block text-sm font-bold text-[#10251F]">
                        Phone Number
                      </label>
                      <input
                        required
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        placeholder="+234..."
                        className="w-full rounded-xl border border-slate-200 bg-[#F7F5EE] px-4 py-4 text-sm outline-none transition focus:border-[#D1A45D] focus:bg-white"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="mb-2 block text-sm font-bold text-[#10251F]">
                      Organisation / Institution
                    </label>
                    <input
                      name="organisation"
                      value={formData.organisation}
                      onChange={handleChange}
                      placeholder="School, organisation or company"
                      className="w-full rounded-xl border border-slate-200 bg-[#F7F5EE] px-4 py-4 text-sm outline-none transition focus:border-[#D1A45D] focus:bg-white"
                    />
                  </div>

                  <div>
                    <label className="mb-2 block text-sm font-bold text-[#10251F]">
                      Your Role
                    </label>
                    <select
                      required
                      name="role"
                      value={formData.role}
                      onChange={handleChange}
                      className="w-full rounded-xl border border-slate-200 bg-[#F7F5EE] px-4 py-4 text-sm outline-none transition focus:border-[#D1A45D] focus:bg-white"
                    >
                      <option value="">Select your role</option>
                      <option value="student">Student</option>
                      <option value="teacher">Teacher / Educator</option>
                      <option value="school-admin">School Administrator</option>
                      <option value="lecturer">Lecturer / Researcher</option>
                      <option value="business">Business / Industry</option>
                      <option value="government">Government Representative</option>
                      <option value="other">Other</option>
                    </select>
                  </div>
                  {errorMessage && (
  <div className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-600">
    {errorMessage}
  </div>
)}

                  <button
  type="submit"
  disabled={isSubmitting}
  className="group flex w-full items-center justify-center gap-3 rounded-md bg-[#10251F] px-7 py-4 font-bold text-white transition hover:bg-[#D1A45D] hover:text-[#10251F] disabled:cursor-not-allowed disabled:opacity-60"
>
  {isSubmitting ? "Submitting..." : "Submit Registration"}

  {!isSubmitting && (
    <ArrowRight
      size={19}
      className="transition-transform group-hover:translate-x-1"
    />
  )}
</button>

                  <p className="text-center text-xs leading-6 text-slate-400">
                    By submitting, you express interest in participating in
                    AEIS 2027. Registration confirmation will be provided
                    through the official event channels.
                  </p>
                </form>
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
