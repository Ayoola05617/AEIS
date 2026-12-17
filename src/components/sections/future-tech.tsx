import Link from "next/link";
import {
  ArrowRight,
  Code2,
  Monitor,
  Trophy,
  Lightbulb,
  Rocket,
  CheckCircle2,
} from "lucide-react";

const challenges = [
  {
    number: "01",
    title: "Digital Technology Competition",
    category: "INDIVIDUAL CHALLENGE",
    description:
      "An individual computer-based competition designed to identify outstanding young talents in digital literacy, technology knowledge, logical reasoning and problem-solving.",
    icon: Monitor,
    features: [
      "Individual participation",
      "Computer-based assessment",
      "Digital technology knowledge",
      "SS1–SS3 · closes 15 Jan 2027",
      "Free to enter · ₦2,500 after passing Stage One",
    ],
    href: "/register?type=cbt",
    button: "Register as an Innovator",
  },
  {
    number: "02",
    title: "Future Tech School Hackathon",
    category: "SCHOOL TEAM CHALLENGE",
    description:
      "A collaborative innovation challenge where secondary school teams develop and present technology-driven solutions to real-world problems.",
    icon: Code2,
    features: [
      "School-based participation",
      "Collaborative team projects",
      "Practical problem-solving",
      "3–5 students + teacher · 20 schools max",
      "₦25,000 per team · closes 19 Feb 2027",
    ],
    href: "/register?type=school-hackathon",
    button: "Register Your School Team",
  },
];

export default function FutureTech() {
  return (
    <section
      id="future-tech"
      className="relative overflow-hidden bg-[#10251F] px-5 py-24 text-white md:px-10 lg:px-16 lg:py-32"
    >
      {/* Background Decoration */}
      <div className="pointer-events-none absolute inset-y-0 right-0 w-px bg-white/10" />
      <div className="pointer-events-none absolute right-[12%] top-0 h-32 w-px bg-[#D1A45D]/40" />

      <div className="relative mx-auto max-w-360">
        {/* Section Heading */}
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 border-l-2 border-[#D1A45D] pl-3">
            <Lightbulb size={15} className="text-[#D1A45D]" />
            <span className="text-[10px] font-bold uppercase tracking-[2px] text-[#D1A45D]">
              Youth Talent & Innovation
            </span>
          </div>

          <h2 className="mt-5 text-4xl font-extrabold leading-tight md:text-5xl lg:text-5xl">
            Future Tech
            <br />
            <span className="text-[#D1A45D]">Innovation Challenge.</span>
          </h2>

          <p className="mt-5 max-w-2xl text-base leading-7 text-white/60 md:text-lg">
            Young minds. Bold ideas. Real solutions. A platform designed
            to discover, challenge and celebrate the next generation
            of African technology innovators.
          </p>
        </div>

        {/* Challenge Cards */}
        <div className="mt-10 grid gap-5 lg:grid-cols-2">
          {challenges.map((challenge) => {
            const Icon = challenge.icon;

            return (
              <div
                key={challenge.number}
                className="group rounded-xl border border-[#D1A45D]/25 bg-[#F7F5EE] p-6 text-[#10251F] transition duration-300 hover:-translate-y-1 hover:border-[#D1A45D] md:p-8"
              >
                <div className="flex items-center justify-between">
                  <span className="text-sm font-bold tracking-[3px] text-[#D1A45D]">
                    {challenge.number}
                  </span>

                  <div className="flex h-14 w-14 items-center justify-center rounded-xl border border-[#10251F]/10 bg-[#10251F] text-[#D1A45D]">
                    <Icon size={27} />
                  </div>
                </div>

                <p className="mt-6 text-[10px] font-bold tracking-[2px] text-[#5A6D62]">
                  {challenge.category}
                </p>

                <h3 className="mt-3 text-2xl font-extrabold md:text-3xl">
                  {challenge.title}
                </h3>

                <p className="mt-4 leading-7 text-[#526159]">
                  {challenge.description}
                </p>

                <div className="mt-6 grid gap-3 sm:grid-cols-2">
                  {challenge.features.map((feature) => (
                    <div
                      key={feature}
                      className="flex items-center gap-2 text-sm text-[#526159]"
                    >
                      <CheckCircle2
                        size={17}
                        className="shrink-0 text-[#9A742F]"
                      />
                      {feature}
                    </div>
                  ))}
                </div>

                <Link
                  href={challenge.href}
                  className="mt-8 flex items-center justify-center gap-3 rounded-md bg-[#10251F] px-6 py-3 text-sm font-bold text-white transition hover:bg-[#D1A45D] hover:text-[#10251F]"
                >
                  {challenge.button}
                  <ArrowRight size={18} />
                </Link>
              </div>
            );
          })}
        </div>

        {/* Bottom Message */}
        <div className="mt-10 flex flex-col gap-5 border-y border-white/10 py-6 md:flex-row md:items-center md:justify-between md:px-2">
          <div className="flex items-center gap-4">
            <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-[#E7B447]/10 text-[#E7B447]">
              <Trophy size={28} />
            </div>

            <div>
              <h3 className="font-bold text-white">
                Your Ideas Deserve a Platform.
              </h3>
              <p className="mt-1 text-sm text-white/50">
                Discover. Compete. Innovate. Excel.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 text-sm font-semibold text-[#E7B447]">
            <Rocket size={20} />
            Building Africa&apos;s Next Generation of Innovators
          </div>
        </div>
      </div>
    </section>
  );
}
