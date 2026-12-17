import Link from "next/link";
import {
  ArrowUpRight,
  Mail,
  MapPin,
  Phone,
  Sparkles,
} from "lucide-react";
import Image from "next/image";

const footerLinks = [
  { label: "About", href: "/#about" },
  { label: "Programmes", href: "/#programmes" },
  { label: "Future Tech Challenge", href: "/#future-tech" },
  { label: "Educators Workshop", href: "/#educators" },
  { label: "Our Impact", href: "/#impact" },
  { label: "Partnerships", href: "/#partners" },
];

export default function Footer() {
  return (
    <footer className="bg-[#10251F] text-white">
      <div className="mx-auto max-w-360 px-5 pb-10 pt-20 md:px-10 lg:px-16">
        <div className="grid gap-14 border-b border-white/10 pb-14 md:grid-cols-2 lg:grid-cols-[1.4fr_0.8fr_1fr]">
          <div>
            <Link href="/" className="inline-flex items-center gap-3">
              <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-md border border-[#D1A45D]/35 bg-[#F7F5EE] p-1.5">
  <Image
    src="/images/background.png"
    alt="AEIS 2027 Logo"
    fill
    className="object-contain"
  />
</div>
              <div>
                <p className="text-xl font-extrabold">
                  AEIS<span className="text-[#D1A45D]">.</span>
                </p>
                <p className="text-[9px] font-semibold uppercase tracking-[2px] text-white/50">
                  Africa Education Innovation Summit
                </p>
              </div>
            </Link>

            <p className="mt-7 max-w-sm text-sm leading-8 text-white/55">
              Reimagining education in the age of AI. Bringing Africa&apos;s
              education leaders, innovators and young talents together
              to shape the future of learning.
            </p>

            <div className="mt-7 flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#D1A45D]">
              <Sparkles size={15} />
              From Grassroots to Global
            </div>
          </div>

          <div>
            <h3 className="text-sm font-extrabold uppercase tracking-widest">
              Explore
            </h3>

            <div className="mt-7 flex flex-col gap-4">
              {footerLinks.map((link) => (
                <Link
                  key={link.label}
                  href={link.href}
                  className="w-fit text-sm text-white/55 transition hover:text-[#D1A45D]"
                >
                  {link.label}
                </Link>
              ))}
              <Link
                href="/register"
                className="flex w-fit items-center gap-2 text-sm font-bold text-[#D1A45D] hover:text-white"
              >
                Register Now
                <ArrowUpRight size={15} />
              </Link>
            </div>
          </div>

          <div>
            <h3 className="text-sm font-extrabold uppercase tracking-widest">
              Contact
            </h3>

            <div className="mt-7 flex flex-col gap-5">
              <div className="flex items-start gap-3">
                <MapPin size={18} className="mt-1 shrink-0 text-[#D1A45D]" />
                <p className="text-sm leading-7 text-white/55">
                  Ilorin Innovation Lab,
                  <br />
                  Kwara State Library Complex,
                  <br />
                  Post Office, Ilorin
                </p>
              </div>

              <a
                href="mailto:info@tech2grassroots.africa"
                className="flex items-center gap-3 text-sm text-white/55 transition hover:text-[#D1A45D]"
              >
                <Mail size={18} className="text-[#D1A45D]" />
                info@tech2grassroots.africa
              </a>

              <a
                href="tel:+2348066406464"
                className="flex items-center gap-3 text-sm text-white/55 transition hover:text-[#D1A45D]"
              >
                <Phone size={18} className="text-[#D1A45D]" />
                +234 806 640 6464
              </a>

              <a
                href="https://tech2grassroots.africa"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-sm font-semibold text-[#D1A45D] hover:text-white"
              >
                Visit Tech2Grassroots Africa
                <ArrowUpRight size={15} />
              </a>
            </div>
          </div>
        </div>

        <div className="flex flex-col items-center justify-between gap-5 pt-8 text-center sm:flex-row sm:text-left">
          <p className="text-xs text-white/40">
            © {new Date().getFullYear()} Africa Education Innovation Summit.
            All rights reserved.
          </p>

          <p className="text-xs text-white/40">
            Powered by Tech2Grassroots Africa
          </p>
        </div>
      </div>
    </footer>
  );
}
