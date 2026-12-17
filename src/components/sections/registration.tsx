import Link from "next/link";
import { ArrowRight, ClipboardList, Code2, Monitor } from "lucide-react";
import { CATEGORIES, EVENT } from "@/lib/registration-config";

const competitions = [
  {
    type: "cbt",
    icon: Monitor,
    title: "Individual CBT competition",
    audience: "SS1–SS3 students",
    closes: "15 January 2027",
    fee: "Free to register. ₦2,500 is payable only after passing Stage One, to proceed to Stage Two.",
    dates: [
      ["Stage One", "23 Jan 2027 · online, from anywhere"],
      ["Stage Two", "13 Feb 2027 · at our office"],
      ["Final assessment", "27 Feb 2027 · at our office"],
      ["Awards", "20 Mar 2027 at AEIS"],
    ],
  },
  {
    type: "school-hackathon",
    icon: Code2,
    title: "Secondary-school hackathon",
    audience: "3–5 students + supervising teacher · limited to 20 schools",
    closes: "19 February 2027",
    fee: "₦25,000 per school team.",
    dates: [
      ["Orientation", "4 Mar 2027"],
      ["Initial presentations", "12 Mar 2027"],
      ["Finals & awards", "20 Mar 2027 at AEIS"],
    ],
  },
];

export default function Registration() {
  return (
    <section id="register" className="relative overflow-hidden bg-[#F7F5EE] py-24 md:py-32">
      <div className="mx-auto max-w-360 px-5 md:px-10 lg:px-16">
        <div className="mx-auto mb-12 max-w-3xl text-center">
          <div className="mb-6 inline-flex items-center gap-2 border-l-2 border-[#D1A45D] pl-3">
            <ClipboardList size={15} className="text-[#10251F]" />
            <span className="text-[10px] font-bold uppercase tracking-[2px] text-[#10251F]">
              Registration is open
            </span>
          </div>

          <h2 className="text-4xl font-extrabold leading-tight tracking-tight text-[#10251F] md:text-5xl">
            Register for
            <span className="text-[#D1A45D]"> AEIS 2027.</span>
          </h2>

          <p className="mt-4 text-base leading-7 text-slate-600">
            One registration link for everyone. Choose what you are
            registering for from the dropdown and the right form appears.
            {" "}{EVENT.date} · {EVENT.venue}.
          </p>
        </div>

        {/* Competition deadlines and fees */}
        <div className="grid gap-5 lg:grid-cols-2">
          {competitions.map((c) => {
            const Icon = c.icon;
            return (
              <div key={c.type} className="flex flex-col rounded-3xl border border-slate-200 bg-white p-6 md:p-8">
                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#10251F] text-[#D1A45D]">
                    <Icon size={24} />
                  </div>
                  <div>
                    <h3 className="text-xl font-extrabold text-[#10251F]">{c.title}</h3>
                    <p className="mt-1 text-sm text-slate-500">{c.audience}</p>
                  </div>
                </div>

                <div className="mt-6 grid gap-3 sm:grid-cols-2">
                  <div className="rounded-xl bg-[#D1A45D]/15 p-4">
                    <p className="text-[11px] font-bold uppercase tracking-wider text-slate-600">
                      Registration closes
                    </p>
                    <p className="mt-1 text-lg font-extrabold text-[#10251F]">{c.closes}</p>
                  </div>
                  <div className="rounded-xl bg-[#10251F] p-4 text-white">
                    <p className="text-[11px] font-bold uppercase tracking-wider text-white/60">Fee</p>
                    <p className="mt-1 text-sm font-bold leading-6">{c.fee}</p>
                  </div>
                </div>

                <dl className="mt-5 space-y-2 text-sm">
                  {c.dates.map(([label, value]) => (
                    <div key={label} className="flex justify-between gap-4 border-b border-slate-100 pb-2">
                      <dt className="text-slate-500">{label}</dt>
                      <dd className="text-right font-semibold text-[#10251F]">{value}</dd>
                    </div>
                  ))}
                </dl>

                <Link
                  href={`${EVENT.registerPath}?type=${c.type}`}
                  className="mt-6 inline-flex items-center justify-center gap-2 rounded-md bg-[#10251F] px-6 py-3 text-sm font-bold text-white transition hover:bg-[#D1A45D] hover:text-[#10251F]"
                >
                  Register <ArrowRight size={17} />
                </Link>
              </div>
            );
          })}
        </div>

        {/* Everything else */}
        <div className="mt-8 rounded-3xl border border-slate-200 bg-white p-6 md:p-8">
          <h3 className="text-lg font-extrabold text-[#10251F]">Also registering on the same link</h3>
          <div className="mt-4 flex flex-wrap gap-2">
            {CATEGORIES.filter((c) => c.value !== "cbt" && c.value !== "school-hackathon").map((c) => (
              <Link
                key={c.value}
                href={`${EVENT.registerPath}?type=${c.value}`}
                className="rounded-full border border-slate-200 bg-[#F7F5EE] px-4 py-2 text-sm font-semibold text-[#10251F] transition hover:border-[#D1A45D]"
              >
                {c.label}
              </Link>
            ))}
          </div>
          <p className="mt-5 text-sm leading-7 text-slate-500">
            Students may use their own phone number or email, or a
            parent&apos;s, guardian&apos;s or teacher&apos;s. A personal
            student email is not required.
          </p>
        </div>

        <div className="mt-10 text-center">
          <Link
            href={EVENT.registerPath}
            className="group inline-flex items-center gap-3 rounded-md bg-[#D1A45D] px-8 py-4 font-bold text-[#10251F] transition hover:bg-[#10251F] hover:text-white"
          >
            Go to registration
            <ArrowRight size={19} className="transition-transform group-hover:translate-x-1" />
          </Link>
          <p className="mt-3 text-xs text-slate-500">{EVENT.website}/register</p>
        </div>
      </div>
    </section>
  );
}
