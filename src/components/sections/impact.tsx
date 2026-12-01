import Link from "next/link";
import {
  ArrowUpRight,
  BookOpen,
  BrainCircuit,
  Code2,
  GraduationCap,
  Lightbulb,
  School,
  Sparkles,
} from "lucide-react";

const initiatives = [
  {
    number: "01",
    title: "Kwara Innovation Lab",
    description:
      "Creating opportunities for young people to explore technology, develop practical skills and turn ideas into meaningful solutions.",
    icon: Lightbulb,
  },
  {
    number: "02",
    title: "Tech2School",
    description:
      "Connecting schools with digital learning opportunities, technology resources and innovation-driven educational experiences.",
    icon: School,
  },
  {
    number: "03",
    title: "STEAM & AI Education",
    description:
      "Encouraging students to explore science, technology, engineering, arts, mathematics and artificial intelligence.",
    icon: BrainCircuit,
  },
  {
    number: "04",
    title: "Digital Learning & E-Libraries",
    description:
      "Supporting access to digital learning resources and modern approaches to teaching, research and knowledge sharing.",
    icon: BookOpen,
  },
];

export default function Impact() {
  return (
    <section
      id="impact"
      className="relative overflow-hidden bg-[#F7F5EE] py-24 md:py-32"
    >
      <div className="mx-auto max-w-360 px-5 md:px-10 lg:px-16">
        <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:items-start">
          <div>
            <div className="mb-6 inline-flex items-center gap-2 border-l-2 border-[#D1A45D] pl-3">
              <Sparkles size={15} className="text-[#10251F]" />
              <span className="text-[10px] font-bold uppercase tracking-[2px] text-[#10251F]">
                Beyond the Summit
              </span>
            </div>

            <h2 className="text-4xl font-extrabold leading-tight tracking-tight text-[#10251F] md:text-5xl">
              Innovation That
              <br />
              Starts at the
              <span className="text-[#D1A45D]"> Grassroots.</span>
            </h2>

            <p className="mt-7 max-w-lg text-base leading-8 text-slate-600">
              Africa&apos;s education transformation requires more than
              conversations. It requires practical opportunities, access
              to technology and sustained investment in people.
            </p>

            <p className="mt-5 max-w-lg text-base leading-8 text-slate-600">
              Through its initiatives, Tech2Grassroots Africa works to
              connect learners, educators and communities with the tools
              and opportunities to participate in the digital future.
            </p>

            <Link
              href="https://tech2grassroots.africa"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-9 inline-flex items-center gap-3 rounded-md bg-[#10251F] px-7 py-4 text-sm font-bold text-white transition hover:bg-[#D1A45D] hover:text-[#10251F]"
            >
              Explore Tech2Grassroots Africa
              <ArrowUpRight size={18} />
            </Link>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {initiatives.map((item) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.number}
                  className="group rounded-3xl border border-[#10251F]/10 bg-white p-6 transition duration-300 hover:-translate-y-1 hover:border-[#D1A45D]/60"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#D1A45D]/15 text-[#10251F] transition group-hover:bg-[#10251F] group-hover:text-[#D1A45D]">
                      <Icon size={23} />
                    </div>
                    <span className="text-xs font-bold tracking-widest text-slate-300">
                      {item.number}
                    </span>
                  </div>

                  <h3 className="mt-5 text-xl font-extrabold text-[#10251F]">
                    {item.title}
                  </h3>

                  <p className="mt-2 text-sm leading-6 text-slate-500">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        <div className="mt-12 rounded-4xl bg-[#10251F] p-7 text-white md:p-9">
          <div className="grid gap-8 md:grid-cols-[1fr_auto] md:items-center">
            <div>
              <div className="flex items-center gap-2 text-[#D1A45D]">
                <GraduationCap size={20} />
                <span className="text-xs font-bold uppercase tracking-[2px]">
                  Our Commitment
                </span>
              </div>

              <h3 className="mt-5 max-w-2xl text-3xl font-extrabold leading-tight md:text-4xl">
                Every young African deserves the opportunity to innovate,
                build and lead.
              </h3>
            </div>

            <div className="flex h-20 w-20 items-center justify-center rounded-3xl border border-white/10 bg-white/5">
              <Code2 size={36} className="text-[#D1A45D]" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
