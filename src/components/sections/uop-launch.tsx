import Link from "next/link";
import {
  ArrowUpRight,
  Heart,
  Brain,
  Hand,
  GraduationCap,
  Target,
  Sparkles,
} from "lucide-react";

const pillars = [
  {
    icon: Heart,
    title: "HEART",
    subtitle: "Identity & Purpose",
    description:
      "Discover your identity, develop character and find purpose in your personal and professional journey.",
    color: "text-[#D1A45D]",
    bg: "bg-[#D1A45D]/10",
  },
  {
    icon: Brain,
    title: "HEAD",
    subtitle: "Knowledge & Intelligence",
    description:
      "Develop critical thinking, creativity, knowledge and the intelligence needed to navigate a changing world.",
    color: "text-[#D1A45D]",
    bg: "bg-[#D1A45D]/10",
  },
  {
    icon: Hand,
    title: "HAND",
    subtitle: "Skills & Practical Impact",
    description:
      "Translate knowledge into practical competencies, enterprise and meaningful contributions to society.",
    color: "text-[#D1A45D]",
    bg: "bg-[#D1A45D]/10",
  },
];

export default function UopLaunch() {
  return (
    <section
      id="uop"
      className="relative overflow-hidden bg-[#10251F] px-5 py-24 text-white md:px-10 lg:px-16 lg:py-32"
    >
      <div className="absolute inset-y-0 right-0 w-px bg-white/10" />
      <div className="absolute right-[12%] top-0 h-32 w-px bg-[#D1A45D]/40" />

      <div className="relative mx-auto max-w-360">
        <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
          <div>
            <div className="inline-flex items-center gap-2 border-l-2 border-[#D1A45D] pl-3">
              <Sparkles size={15} className="text-[#D1A45D]" />
              <span className="text-[10px] font-bold uppercase tracking-[2px] text-[#D1A45D]">
                Special Platform Launch
              </span>
            </div>

            <h2 className="mt-5 text-5xl font-extrabold leading-tight md:text-6xl lg:text-6xl">
              University of
              <br />
              <span className="text-[#D1A45D]">Purpose.</span>
            </h2>

            <p className="mt-4 text-sm font-bold uppercase tracking-[3px] text-[#D1A45D]">
              UOP.Academy
            </p>

            <h3 className="mt-8 max-w-xl text-2xl font-bold leading-relaxed md:text-3xl">
              Beyond Certificates. Beyond the Classroom.
            </h3>

            <p className="mt-5 max-w-xl leading-7 text-white/60">
              University of Purpose is a purpose-driven human capital
              development platform designed to empower young Africans
              with the identity, intelligence, skills and competencies
              needed to thrive in enterprise, technology, leadership
              and the future of work.
            </p>

            <div className="mt-9 flex flex-wrap gap-4">
              <Link
                href="https://uop.academy"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 rounded-full bg-[#D1A45D] px-7 py-4 font-bold text-[#10251F] transition hover:bg-white"
              >
                Explore UOP.Academy
                <ArrowUpRight size={18} />
              </Link>

              <Link
                href="https://uop.academy/#waitlist"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 rounded-md bg-[#D1A45D] px-7 py-4 font-bold text-[#10251F] transition hover:bg-white"
              >
                Join the Waitlist
              </Link>
            </div>

            <div className="mt-10 flex items-center gap-3 text-sm text-white/50">
              <Target size={19} className="text-[#D1A45D]" />
              Developing purpose-driven talent for Africa and beyond.
            </div>
          </div>

          {/* Right Side */}
          <div className="relative">
            <div className="rounded-xl border border-white/10 bg-[#10251F] p-6 md:p-8">
              <div className="mb-7">
                <p className="text-xs font-bold uppercase tracking-[3px] text-[#D1A45D]">
                  The UOP Framework
                </p>
                <h3 className="mt-3 text-2xl font-extrabold">
                  Developing the Whole Person.
                </h3>
                <p className="mt-3 text-sm leading-7 text-white/50">
                  A holistic approach to human capital development
                  through three interconnected pillars.
                </p>
              </div>

              <div className="space-y-4">
                {pillars.map((pillar) => {
                  const Icon = pillar.icon;

                  return (
                    <div
                      key={pillar.title}
                      className="flex gap-4 rounded-lg border border-white/10 bg-white/2.5 p-4 transition hover:border-[#D1A45D]/40"
                    >
                      <div
                        className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-xl ${pillar.bg} ${pillar.color}`}
                      >
                        <Icon size={27} />
                      </div>

                      <div>
                        <div className="flex flex-wrap items-center gap-2">
                          <h4 className="font-extrabold tracking-wider">
                            {pillar.title}
                          </h4>
                          <span className="text-xs text-white/40">
                            {pillar.subtitle}
                          </span>
                        </div>

                        <p className="mt-2 text-sm leading-6 text-white/55">
                          {pillar.description}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="mt-7 rounded-2xl border border-[#D1A45D]/20 bg-[#D1A45D]/10 p-5">
                <div className="flex items-center gap-3 text-[#D1A45D]">
                  <GraduationCap size={23} />
                  <span className="font-bold">
                    Purpose. Competence. Impact.
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
