import {
  ArrowUpRight,
  Mic2,
  GraduationCap,
  Trophy,
  Cpu,
  Handshake,
  Presentation,
} from "lucide-react";

const programmes = [
  {
    number: "01",
    title: "Keynote Speeches",
    description:
      "Hear from visionary leaders, education experts and technology pioneers exploring the future of education and innovation.",
    icon: Mic2,
    category: "LEADERSHIP & VISION",
  },
  {
    number: "02",
    title: "Leadership & Policy Dialogue",
    description:
      "Engage with policymakers, institutional leaders and industry stakeholders on the transformation of education across Africa.",
    icon: Presentation,
    category: "POLICY & COLLABORATION",
  },
  {
    number: "03",
    title: "Future Tech Innovation Challenge",
    description:
      "Discover young talents competing through digital technology assessments and practical school innovation challenges.",
    icon: Trophy,
    category: "YOUTH INNOVATION",
  },
  {
    number: "04",
    title: "Educators Innovation Workshop",
    description:
      "Equip ICT teachers and lecturers with practical AI tools and emerging technologies for teaching and learning.",
    icon: GraduationCap,
    category: "SKILLS DEVELOPMENT",
  },
  {
    number: "05",
    title: "Technology & Innovation Exhibition",
    description:
      "Experience creative projects, technology solutions and innovation milestones from participating institutions.",
    icon: Cpu,
    category: "TECHNOLOGY SHOWCASE",
  },
  {
    number: "06",
    title: "Strategic Partnerships",
    description:
      "Connect with organizations, institutions and partners committed to advancing education and digital inclusion.",
    icon: Handshake,
    category: "PARTNERSHIPS",
  },
];

export default function Programmes() {
  return (
    <section
      id="programmes"
      className="bg-white px-5 py-24 md:px-10 lg:px-16 lg:py-32"
    >
      <div className="mx-auto max-w-360">

        {/* Heading */}
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">

          <div>
            <span className="text-xs font-extrabold uppercase tracking-[3px] text-[#10251F]">
              What To Expect
            </span>

            <h2 className="mt-3 text-4xl font-extrabold tracking-tight text-[#10251F] md:text-5xl lg:text-5xl">
              One Summit.
              <br />
              <span className="text-[#D1A45D]">Multiple Experiences.</span>
            </h2>
          </div>

          <p className="max-w-md leading-8 text-slate-500">
            An exciting convergence of ideas, technology, learning and
            collaboration designed to create meaningful impact.
          </p>

        </div>

        {/* Programme Cards */}
        <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3">

          {programmes.map((programme) => {
            const Icon = programme.icon;

            return (
              <div
                key={programme.number}
                className="group relative overflow-hidden rounded-2xl border border-[#10251F]/10 bg-[#F7F5EE] p-6 transition duration-300 hover:-translate-y-1 hover:border-[#D1A45D]/60 hover:bg-[#10251F] hover:shadow-xl"
              >
                <div className="flex items-center justify-between">

                  <span className="text-sm font-extrabold tracking-widest text-[#10251F] group-hover:text-[#D1A45D]">
                    {programme.number}
                  </span>

                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white text-[#10251F] shadow-sm transition group-hover:bg-white/10 group-hover:text-[#D1A45D]">
                    <Icon size={23} />
                  </div>

                </div>

                <p className="mt-6 text-[10px] font-extrabold tracking-[2px] text-slate-400 group-hover:text-white/40">
                  {programme.category}
                </p>

                <h3 className="mt-3 text-2xl font-extrabold text-[#10251F] transition group-hover:text-white">
                  {programme.title}
                </h3>

                <p className="mt-3 text-sm leading-6 text-slate-500 transition group-hover:text-white/60">
                  {programme.description}
                </p>

                <div className="mt-5 flex items-center gap-2 text-sm font-bold text-[#10251F] transition group-hover:text-[#D1A45D]">
                  Discover More
                  <ArrowUpRight size={17} />
                </div>

              </div>
            );
          })}

        </div>

      </div>
    </section>
  );
}
