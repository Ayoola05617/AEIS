import {
  ArrowUpRight,
  Lightbulb,
  Users,
  Globe2,
  Target,
} from "lucide-react";

const highlights = [
  {
    icon: Lightbulb,
    title: "Innovation",
    description:
      "Promoting creative thinking, emerging technologies and practical solutions to real-world challenges.",
  },
  {
    icon: Users,
    title: "Collaboration",
    description:
      "Connecting educators, policymakers, institutions, industry leaders and young innovators.",
  },
  {
    icon: Globe2,
    title: "Global Opportunities",
    description:
      "Creating pathways that connect African talent, ideas and innovation to global opportunities.",
  },
  {
    icon: Target,
    title: "Real Impact",
    description:
      "Turning conversations into practical initiatives that strengthen Africa's education ecosystem.",
  },
];

export default function About() {
  return (
    <section
      id="about"
      className="bg-[#F7F5EE] px-5 py-24 md:px-10 lg:px-16 lg:py-32"
    >
      <div className="mx-auto max-w-360">

        {/* Section Heading */}
        <div className="grid gap-8 lg:grid-cols-2 lg:items-end">

          <div>
            <span className="text-xs font-extrabold uppercase tracking-[3px] text-[#10251F]">
              About The Summit
            </span>

            <h2 className="mt-3 text-4xl font-extrabold leading-tight tracking-tight text-[#10251F] md:text-5xl lg:text-5xl">
              Education Must
              <br />
              Evolve With
              <br />
              <span className="text-[#D1A45D]">The Future.</span>
            </h2>
          </div>

          <div className="max-w-xl">
            <p className="text-lg leading-9 text-slate-600">
              The Africa Education Innovation Summit (AEIS) is a flagship
              initiative of Tech2Grassroots Africa, bringing together
              stakeholders across the education and technology ecosystem
              to explore new possibilities for learning, innovation and
              human capital development.
            </p>

            <p className="mt-5 leading-8 text-slate-500">
              Through meaningful conversations, practical workshops,
              innovation challenges and strategic partnerships, we aim
              to bridge the gap between education and the evolving
              demands of the digital world.
            </p>

            <a
              href="#programmes"
              className="mt-7 inline-flex items-center gap-2 font-bold text-[#10251F] transition hover:gap-4"
            >
              Explore Summit Experiences
              <ArrowUpRight size={18} />
            </a>
          </div>

        </div>

        {/* Highlights */}
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">

          {highlights.map((item, index) => {
            const Icon = item.icon;

            return (
              <div
                key={item.title}
                className="group rounded-2xl border border-[#10251F]/10 bg-white p-5 transition duration-300 hover:-translate-y-1 hover:border-[#D1A45D]/60 hover:shadow-xl"
              >
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#D1A45D]/15 text-[#10251F] transition group-hover:bg-[#10251F] group-hover:text-[#D1A45D]">
                  <Icon size={26} />
                </div>

                <span className="mt-6 block text-xs font-bold tracking-widest text-slate-300">
                  0{index + 1}
                </span>

                <h3 className="mt-3 text-xl font-extrabold text-[#10251F]">
                  {item.title}
                </h3>

                <p className="mt-2 text-sm leading-6 text-slate-500">
                  {item.description}
                </p>
              </div>
            );
          })}

        </div>

        {/* Bottom Banner */}
        <div className="mt-10 overflow-hidden rounded-3xl bg-[#10251F] p-7 md:p-9">
          <div className="grid gap-8 md:grid-cols-2 md:items-center">

            <div>
              <span className="text-xs font-bold uppercase tracking-[3px] text-[#D1A45D]">
                Our Philosophy
              </span>

              <h3 className="mt-4 text-3xl font-extrabold leading-tight text-white md:text-4xl">
                From Grassroots
                <br />
                To Global Impact.
              </h3>
            </div>

            <p className="max-w-xl leading-8 text-white/65">
              We believe Africa&apos;s future depends on how effectively we
              empower its people with knowledge, relevant skills,
              technology and opportunities to create meaningful change.
            </p>

          </div>
        </div>

      </div>
    </section>
  );
}
