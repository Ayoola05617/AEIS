import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Building2,
  GraduationCap,
  Handshake,
  Lightbulb,
  School,
  Users,
} from "lucide-react";

const partnerTypes = [
  {
    icon: School,
    title: "Secondary Schools",
    description:
      "Bring practical technology, coding, robotics and innovation opportunities closer to students.",
  },
  {
    icon: GraduationCap,
    title: "Higher Institutions",
    description:
      "Create opportunities for research, applied learning and student-led innovation.",
  },
  {
    icon: Building2,
    title: "Government & Agencies",
    description:
      "Support education transformation through strategic programmes and institutional collaboration.",
  },
  {
    icon: Users,
    title: "Development Partners",
    description:
      "Collaborate on initiatives that expand access to technology and meaningful learning.",
  },
];

export default function Partners() {
  return (
    <section id="partners" className="bg-white py-24 md:py-32">
      <div className="mx-auto max-w-360 px-5 md:px-10 lg:px-16">
        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <div className="mb-6 inline-flex items-center gap-2 border-l-2 border-[#D1A45D] pl-3">
              <Handshake size={15} className="text-[#10251F]" />
              <span className="text-[10px] font-bold uppercase tracking-[2px] text-[#10251F]">
                Build With Us
              </span>
            </div>

            <h2 className="text-4xl font-extrabold leading-tight tracking-tight text-[#10251F] md:text-5xl">
              Let&apos;s Build
              <br />
              Africa&apos;s Next
              <span className="text-[#D1A45D]"> Innovation Spaces.</span>
            </h2>

            <p className="mt-7 max-w-lg text-base leading-8 text-slate-600">
              We believe every learning community should have access to
              spaces where young people can explore technology, experiment
              with ideas and develop solutions to real-world challenges.
            </p>

            <p className="mt-5 max-w-lg text-base leading-8 text-slate-600">
              Tech2Grassroots Africa invites institutions and organisations
              to explore partnerships that can support the establishment
              and growth of innovation labs across Africa.
            </p>

            <Link
              href="/register?type=partner"
              className="group mt-9 inline-flex items-center gap-3 rounded-md bg-[#10251F] px-7 py-4 text-sm font-bold text-white transition hover:bg-[#D1A45D] hover:text-[#10251F]"
            >
              Become a Partner
              <ArrowRight
                size={18}
                className="transition-transform group-hover:translate-x-1"
              />
            </Link>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {partnerTypes.map((partner, index) => {
              const Icon = partner.icon;

              return (
                <div
                  key={partner.title}
                  className="rounded-3xl border border-[#10251F]/10 bg-[#F7F5EE] p-6 transition duration-300 hover:-translate-y-1 hover:border-[#D1A45D]/60 hover:bg-white"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#10251F] text-[#D1A45D]">
                    <Icon size={23} />
                  </div>

                  <p className="mt-6 text-xs font-bold uppercase tracking-widest text-[#10251F]">
                    Partnership {String(index + 1).padStart(2, "0")}
                  </p>

                  <h3 className="mt-2 text-xl font-extrabold text-[#10251F]">
                    {partner.title}
                  </h3>

                  <p className="mt-2 text-sm leading-6 text-slate-500">
                    {partner.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        <div className="mt-12 overflow-hidden rounded-4xl bg-[#10251F] p-7 text-white md:p-9">
          <div className="grid gap-8 md:grid-cols-[1fr_auto] md:items-center">
            <div>
              <div className="flex items-center gap-2 text-white/80">
                <Lightbulb size={20} />
                <span className="text-xs font-bold uppercase tracking-[2px]">
                  Partnership Opportunities
                </span>
              </div>

              <h3 className="mt-5 max-w-2xl text-3xl font-extrabold leading-tight md:text-4xl">
                Help create the spaces where Africa&apos;s next generation of
                innovators will emerge.
              </h3>

              <p className="mt-4 max-w-xl text-sm leading-7 text-white/80">
                Connect with us at the Africa Education Innovation Summit
                2027 and let&apos;s explore what we can build together.
              </p>
            </div>

            <Link
              href="/register?type=partner"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-7 py-4 text-sm font-bold text-[#10251F] transition hover:bg-[#D1A45D]"
            >
              Explore Partnership
              <ArrowUpRight size={18} />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
