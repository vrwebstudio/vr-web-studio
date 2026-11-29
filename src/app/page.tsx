
import Contact from "@/components/sections/Contact";
import Footer from "@/components/sections/Footer";
import Hero from "@/components/sections/Hero";
import Services from "@/components/sections/Services";
import Work from "@/components/sections/Work";

export default function Home() {
  return (
    <main>
      <Hero />
      <Services />
      <Work />
      <Contact />
      <Footer />
    </main>
  );
}
