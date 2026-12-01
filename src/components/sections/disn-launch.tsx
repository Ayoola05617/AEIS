import Link from "next/link";
import {
  ArrowUpRight,
  School,
  Monitor,
  Bot,
  BookOpen,
  Users,
  Rocket,
  CheckCircle2,
  Globe2,
} from "lucide-react";

const features = [
  {
    icon: Monitor,
    title: "Digital Education",
    description:
      "Structured digital technology learning and access to educational resources.",
  },
  {
    icon: Bot,
    title: "Coding & Robotics",
    description:
      "Hands-on technology experiences that develop creativity and problem-solving.",
  },
  {
    icon: BookOpen,
    title: "AI Literacy",
    description:
      "Introducing learners and educators to artificial intelligence and emerging technologies.",
  },
  {
    icon: Users,
    title: "Teacher Development",
    description:
      "Supporting educators with relevant digital skills and practical training.",
  },
];

export default function DisnLaunch() {
  return (
    <section
      id="disn"
      className="bg-[#F7F5EE] px-5 py-24 md:px-10 lg:px-16 lg:py-32"
    >
      <div className="mx-auto max-w-360">
        <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
          {/* Left Side */}
          <div>
            <div className="inline-flex items-center gap-2 border-l-2 border-[#D1A45D] pl-3">
              <Rocket size={15} className="text-[#10251F]" />
              <span className="text-[10px] font-bold uppercase tracking-[2px] text-[#10251F]">
                Initiative Launch
              </span>
            </div>

            <h2 className="mt-5 text-4xl font-extrabold leading-tight text-[#10251F] md:text-5xl lg:text-5xl">
              Digital Innovation
              <br />
              Schools
              <br />
              <span className="text-[#D1A45D]">Nigeria.</span>
            </h2>

            <p className="mt-4 text-sm font-bold uppercase tracking-[3px] text-slate-400">
              DISN Initiative
            </p>

            <h3 className="mt-8 text-2xl font-bold leading-relaxed text-[#10251F]">
              100 Schools. One Mission. A New Generation of Innovators.
            </h3>

            <p className="mt-5 max-w-xl leading-7 text-slate-600">
              Digital Innovation Schools Nigeria is an initiative
              of Tech2Grassroots Africa designed to accelerate
              digital education, coding, robotics, artificial
              intelligence and practical innovation across schools.
            </p>

            <div className="mt-8 flex items-center gap-3 rounded-md bg-[#10251F] px-7 py-4 font-bold text-white transition hover:bg-[#D1A45D] hover:text-[#10251F]">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#008C83]/10 text-[#008C83]">
                <Globe2 size={25} />
              </div>

              <div>
                <p className="font-bold text-[#10251F]">
                  Connecting Schools to Opportunities
                </p>
                <p className="mt-1 text-sm text-slate-500">
                  Building a digitally empowered education ecosystem.
                </p>
              </div>
            </div>

            <div className="mt-9 flex flex-wrap gap-4">
              <Link
                href="#register"
                className="inline-flex items-center gap-3 rounded-full bg-[#10253D] px-7 py-4 font-bold text-white transition hover:bg-[#D1A45D] hover:text-[#10251F]"
              >
                Register Your School
                <ArrowUpRight size={18} />
              </Link>

              <Link
                href="#partners"
                className="inline-flex items-center gap-3 rounded-full border border-[#10251F]/20 px-7 py-4 font-semibold text-[#10251F] transition hover:border-[#D1A45D] hover:text-[#10251F]"
              >
                Become a Partner
              </Link>
            </div>
          </div>

          {/* Right Side */}
          <div>
            <div className="rounded-3xl bg-[#10251F] p-6 text-white md:p-8">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs font-bold uppercase tracking-[2px] text-[#D1A45D]">
                    The DISN Ecosystem
                  </p>
                  <h3 className="mt-3 text-2xl font-extrabold">
                    What We&apos;re Building
                  </h3>
                </div>

                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#D1A45D]/15 text-[#D1A45D]">
                  <School size={28} />
                </div>
              </div>

              <div className="mt-7 space-y-5">
                {features.map((feature) => {
                  const Icon = feature.icon;

                  return (
                    <div
                      key={feature.title}
                      className="flex gap-4"
                    >
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white/10 text-[#D1A45D]">
                        <Icon size={22} />
                      </div>

                      <div>
                        <h4 className="font-bold">
                          {feature.title}
                        </h4>
                        <p className="mt-1 text-sm leading-6 text-white/50">
                          {feature.description}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="mt-9 rounded-2xl border border-[#D1A45D]/20 bg-[#D1A45D]/10 p-5">
                <div className="flex items-center gap-3 text-[#D1A45D]">
                  <CheckCircle2 size={21} />
                  <p className="font-bold">
                    Join the DISN Initiative
                  </p>
                </div>

                <p className="mt-2 text-sm leading-6 text-white/60">
                  Become part of a growing movement to make
                  digital innovation accessible across schools.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
