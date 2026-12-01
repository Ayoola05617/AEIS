import Link from "next/link";
import {
  ArrowUpRight,
  BrainCircuit,
  BookOpen,
  Presentation,
  Sparkles,
  Users,
  Laptop,
} from "lucide-react";

const learningAreas = [
  {
    icon: BrainCircuit,
    title: "AI Literacy",
    description: "Understanding artificial intelligence and responsible AI adoption in education.",
  },
  {
    icon: Presentation,
    title: "AI-Powered Teaching",
    description: "Using AI tools to improve lesson planning, teaching and student engagement.",
  },
  {
    icon: BookOpen,
    title: "Digital Research",
    description: "Exploring digital productivity and research tools for educators.",
  },
  {
    icon: Laptop,
    title: "Emerging Technologies",
    description: "Discovering new technologies transforming modern classrooms.",
  },
];

export default function EducatorsWorkshop() {
  return (
    <section
      id="educators"
      className="bg-[#F7F5EE] px-5 py-24 md:px-10 lg:px-16 lg:py-32"
    >
      <div className="mx-auto max-w-360">

        <div className="grid gap-10 lg:grid-cols-2 lg:items-center">

          {/* Left Content */}
          <div>
            <div className="inline-flex items-center gap-2 border-l-2 border-[#D1A45D] pl-3">
              <Sparkles size={15} className="text-[#10251F]" />
              <span className="text-[10px] font-bold uppercase tracking-[2px] text-[#10251F]">
                Professional Development
              </span>
            </div>

            <h2 className="mt-5 text-4xl font-extrabold leading-tight tracking-tight text-[#10251F] md:text-5xl lg:text-5xl">
              Empowering the
              <br />
              Educators Who
              <br />
              <span className="text-[#D1A45D]">Shape Tomorrow.</span>
            </h2>

            <p className="mt-5 max-w-xl text-base leading-7 text-slate-600 md:text-lg">
              A special AI and Digital Innovation Workshop designed
              for ICT teachers, university lecturers and education
              professionals who want to prepare learners for the
              demands of a rapidly evolving digital world.
            </p>

            <div className="mt-8 flex flex-wrap gap-5">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#D1A45D]/15 text-[#10251F]">
                  <Users size={21} />
                </div>
                <div>
                  <p className="text-sm font-bold text-[#10253D]">
                    ICT Teachers
                  </p>
                  <p className="text-xs text-slate-500">
                    Secondary Schools
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#D1A45D]/15 text-[#10251F]">
                  <BookOpen size={21} />
                </div>
                <div>
                  <p className="text-sm font-bold text-[#10253D]">
                    Lecturers
                  </p>
                  <p className="text-xs text-slate-500">
                    Higher Institutions
                  </p>
                </div>
              </div>
            </div>

            <Link
              href="#register"
              className="mt-10 inline-flex items-center gap-3 rounded-md bg-[#10251F] px-8 py-4 font-bold text-white transition hover:bg-[#D1A45D] hover:text-[#10251F]"
            >
              Register for the Workshop
              <ArrowUpRight size={19} />
            </Link>
          </div>

          {/* Right Content */}
          <div className="relative">

            <div className="absolute -right-4 -top-4 h-full w-full rounded-3xl border border-[#D1A45D]/25" />

            <div className="relative overflow-hidden rounded-3xl bg-[#10251F] p-6 md:p-8">

              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs font-bold uppercase tracking-[2px] text-[#D1A45D]">
                    Workshop Curriculum
                  </p>
                  <h3 className="mt-2 text-2xl font-extrabold text-white">
                    What You&apos;ll Explore
                  </h3>
                </div>

                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#D1A45D]/15 text-[#D1A45D]">
                  <BrainCircuit size={25} />
                </div>
              </div>

              <div className="mt-7 space-y-5">
                {learningAreas.map((area) => {
                  const Icon = area.icon;

                  return (
                    <div
                      key={area.title}
                      className="flex gap-4"
                    >
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white/10 text-[#D1A45D]">
                        <Icon size={22} />
                      </div>

                      <div>
                        <p className="font-bold text-white">
                          {area.title}
                        </p>
                        <p className="mt-1 text-sm leading-6 text-white/50">
                          {area.description}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="mt-7 rounded-xl border border-[#D1A45D]/20 bg-[#D1A45D]/10 p-4">
                <div className="flex items-center gap-3">
                  <Sparkles size={20} className="text-[#D1A45D]" />
                  <p className="text-sm font-bold text-[#D1A45D]">
                    Learn. Apply. Transform.
                  </p>
                </div>
                <p className="mt-2 text-sm leading-6 text-white/60">
                  Build practical competencies that help you bring
                  innovation into your classroom and institution.
                </p>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
