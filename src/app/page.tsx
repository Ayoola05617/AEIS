import Navbar from "@/components/layout/navbar";
import Hero from "@/components/sections/hero";
import About from "@/components/sections/about";
import Programmes from "@/components/sections/programmes";
import FutureTech from "@/components/sections/future-tech";
import EducatorsWorkshop from "@/components/sections/educators-workshop";
import UopLaunch from "@/components/sections/uop-launch";
import DisnLaunch from "@/components/sections/disn-launch";
import Impact from "@/components/sections/impact";
import Partners from "@/components/sections/partners";
import Registration from "@/components/sections/registration";
import Footer from "@/components/layout/footer";

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <About />
      <Programmes />
      <FutureTech />
      <EducatorsWorkshop />
       <UopLaunch />
      <DisnLaunch />
      <Impact />
      <Partners />
      <Registration />
      <Footer />
    </main>
  );
}