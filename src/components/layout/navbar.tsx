"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X, ArrowUpRight } from "lucide-react";
import Image from "next/image";

const navLinks = [
  { label: "About", href: "/#about" },
  { label: "Programmes", href: "/#programmes" },
  { label: "Our Impact", href: "/#impact" },
  { label: "Partners", href: "/#partners" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="fixed top-0 z-50 w-full border-b border-white/10 bg-[#10251F]/95 backdrop-blur-md">
      <nav className="mx-auto flex h-17 max-w-360 items-center justify-between px-5 md:px-10 lg:px-16">

        {/* Logo */}
        <Link href="/" className="flex items-center gap-3">
          <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-full border border-[#D1A45D]/35 bg-white p-2 shadow-[0_5px_16px_rgba(0,0,0,0.16)]">
  <Image
    src="/images/background.png"
    alt="AEIS 2027 Logo"
    fill
    priority
    className="object-contain"
  />
</div>

          <div>
            <p className="text-lg font-extrabold tracking-tight text-white">
              AEIS<span className="text-[#D1A45D]">.</span>
            </p>
            <p className="text-[9px] font-semibold uppercase tracking-[2px] text-white/60">
              Africa Education Innovation Summit
            </p>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden items-center gap-9 lg:flex">
          {navLinks.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className="text-sm font-medium text-white/75 transition hover:text-[#D1A45D]"
            >
              {link.label}
            </Link>
          ))}
        </div>

        {/* Desktop CTA */}
        <Link
          href="/register"
          className="hidden items-center gap-2 rounded-md bg-[#D1A45D] px-5 py-3 text-sm font-bold text-[#10251F] transition hover:bg-white lg:flex"
        >
          Register Now
          <ArrowUpRight size={17} />
        </Link>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={isOpen}
          className="rounded-lg border border-white/20 p-2 text-white lg:hidden"
        >
          {isOpen ? <X size={23} /> : <Menu size={23} />}
        </button>
      </nav>

      {/* Mobile Navigation */}
      {isOpen && (
        <div className="border-t border-white/10 bg-[#10251F] px-5 py-6 lg:hidden">
          <div className="flex flex-col gap-5">
            {navLinks.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="text-sm font-medium text-white/80 hover:text-[#D1A45D]"
              >
                {link.label}
              </Link>
            ))}

            <Link
              href="/#future-tech"
              onClick={() => setIsOpen(false)}
              className="text-sm font-medium text-white/80 hover:text-[#D1A45D]"
            >
              Future Tech
            </Link>

            <Link
              href="/register"
              onClick={() => setIsOpen(false)}
              className="flex items-center justify-center gap-2 rounded-md bg-[#D1A45D] px-5 py-3 font-bold text-[#10251F]"
            >
              Register Now
              <ArrowUpRight size={17} />
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
