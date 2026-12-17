import type { Metadata } from "next";
import { CalendarDays, MapPin } from "lucide-react";
import Navbar from "@/components/layout/navbar";
import Footer from "@/components/layout/footer";
import RegistrationForm from "@/components/registration/registration-form";
import { EVENT } from "@/lib/registration-config";

export const metadata: Metadata = {
  title: "Register | AEIS 2027",
  description:
    "Register for the Africa Education Innovation Summit 2027: competitions, delegations, exhibitors, sponsors, partners, invited contributors, media and volunteers.",
};

export default async function RegisterPage({
  searchParams,
}: {
  searchParams: Promise<{ type?: string | string[] }>;
}) {
  const { type } = await searchParams;
  const initialType = Array.isArray(type) ? type[0] : type;

  return (
    <main>
      <Navbar />

      <section className="bg-[#10251F] px-5 pb-14 pt-32 text-white md:px-10 lg:px-16">
        <div className="mx-auto max-w-4xl">
          <p className="text-[10px] font-bold uppercase tracking-[2px] text-[#D1A45D]">
            {EVENT.name}
          </p>
          <h1 className="mt-4 text-4xl font-extrabold leading-tight tracking-tight md:text-5xl">
            Register for <span className="text-[#D1A45D]">AEIS 2027.</span>
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-7 text-white/70">
            Theme: {EVENT.theme}. Select what you are registering for and
            complete the form that appears. Every registration receives a
            reference number and the next step.
          </p>
          <div className="mt-7 flex flex-wrap gap-x-8 gap-y-3 text-sm font-semibold">
            <span className="inline-flex items-center gap-2">
              <CalendarDays size={17} className="text-[#D1A45D]" /> {EVENT.date}
            </span>
            <span className="inline-flex items-center gap-2">
              <MapPin size={17} className="text-[#D1A45D]" /> {EVENT.venue}
            </span>
          </div>
        </div>
      </section>

      <section className="bg-[#F7F5EE] px-5 py-14 md:px-10 md:py-20 lg:px-16">
        <div className="mx-auto max-w-4xl">
          <RegistrationForm initialType={initialType} />
        </div>
      </section>

      <Footer />
    </main>
  );
}
