import Link from "next/link";
import {
  ArrowRight,
  CalendarDays,
  MapPin,
  Sparkles,
  Play,
} from "lucide-react";

const HERO_IMAGE =
  "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTiKV0G_KDK_yzQo2l2eNOTFiSzXLef9_mPh1Eomlm5Nw&s=10";

export default function Hero() {
  return (
    <section id="home" className="relative isolate flex min-h-155 flex-col justify-center overflow-hidden bg-[#10251F] text-white lg:min-h-170">

      {/* Background Image */}
      <div
        className="absolute inset-0 -z-30 scale-[1.035] bg-cover bg-position-[62%_center] blur-[5px] grayscale-15"
        style={{ backgroundImage: `url("${HERO_IMAGE}")` }}
      />

      {/* Dark Overlay */}
      <div className="absolute inset-0 -z-20 bg-[#10251F]/78" />

      {/* Topographic Lines */}
      <div className="absolute inset-0 -z-10 border-b border-white/10 bg-[#10251F]/12" />

      <div className="pointer-events-none absolute right-0 top-0 -z-10 h-full w-[38%] border-l border-white/10" />

      {/* Hero Content */}
      <div className="mx-auto w-full max-w-360 px-5 pb-10 pt-28 md:px-10 lg:px-16 lg:pb-14 lg:pt-32">

        <div className="max-w-4xl">

          {/* Event Badge */}
          <div className="mb-6 inline-flex items-center gap-3 border-l-2 border-[#D1A45D] pl-4">

            <span className="h-2 w-2 rounded-sm bg-[#D1A45D]" />

            <span className="text-[10px] font-bold uppercase tracking-[2px] text-white/90 sm:text-xs">
              A Flagship Initiative of Tech2Grassroots Africa
            </span>
          </div>

          {/* Heading */}
          <h1 className="max-w-190 text-5xl font-extrabold leading-[1.02] tracking-[-0.035em] sm:text-6xl md:text-7xl lg:text-[72px]">
            Reimagining
            <br />
            Education in
            <br />
            the Age of{" "}
            <span className="text-[#D1A45D]">AI.</span>
          </h1>

          {/* Description */}
          <p className="mt-6 max-w-2xl text-base leading-7 text-white/75 md:text-lg">
            Bringing together Africa&apos;s education leaders, policymakers,
            technology innovators and young talents to shape the future
            of learning and unlock the next generation of possibilities.
          </p>

          {/* Event Information */}
          <div className="mt-7 flex flex-wrap items-center gap-x-8 gap-y-5">

            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-md border border-white/20 bg-[#10251F]/40">
                <CalendarDays size={19} className="text-[#D1A45D]" />
              </div>

              <div>
                <p className="text-xs text-white/50">Event Date</p>
                <p className="text-sm font-bold">Saturday, 20 March 2027</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-md border border-white/20 bg-[#10251F]/40">
                <MapPin size={19} className="text-[#D1A45D]" />
              </div>

              <div>
                <p className="text-xs text-white/50">Event Location</p>
                <p className="text-sm font-bold">Ilorin Innovation Hub, Ilorin</p>
              </div>
            </div>

          </div>

          {/* Buttons */}
          <div className="mt-8 flex flex-col gap-4 sm:flex-row">

            <Link
              href="/register"
              className="group flex items-center justify-center gap-3 rounded-md bg-[#D1A45D] px-7 py-3.5 font-bold text-[#10251F] transition duration-300 hover:bg-white"
            >
              Register Now

              <ArrowRight
                size={19}
                className="transition-transform group-hover:translate-x-1"
              />
            </Link>

            <Link
              href="#about"
              className="flex items-center justify-center gap-3 rounded-md border border-white/35 px-7 py-3.5 font-semibold text-white transition duration-300 hover:border-[#D1A45D] hover:text-[#D1A45D]"
            >
              <Play size={16} className="text-[#D1A45D]" />
              Discover AEIS 2027
            </Link>

          </div>

          {/* Supporting Message */}
          <div className="mt-7 flex items-center gap-3 text-xs tracking-wide text-white/55">
            <Sparkles size={15} className="text-[#D1A45D]" />
            From Grassroots to Global. From Potential to Purpose.
          </div>

        </div>
      </div>

      {/* Bottom Information Strip */}
      <div className="relative mt-auto w-full border-t border-white/10 bg-[#10251F]/95">
        <div className="mx-auto flex max-w-360 flex-col gap-3 px-5 py-4 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between md:px-10 md:py-5 lg:px-16">

          <p className="text-[10px] font-semibold uppercase tracking-[2px] text-white/50">
            Building Africa&apos;s Future Through Innovation
          </p>

          <div className="flex flex-wrap gap-x-5 gap-y-2 text-[11px] font-semibold text-white/80">
            <span>Education</span>
            <span>Technology</span>
            <span>Innovation</span>
            <span>Impact</span>
          </div>

        </div>
      </div>

    </section>
  );
}
