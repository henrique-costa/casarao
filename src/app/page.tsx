import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { Classes } from "@/components/sections/Classes";
import { Events } from "@/components/sections/Events";
import { Gallery } from "@/components/sections/Gallery";
import { Contact } from "@/components/sections/Contact";
import { Footer } from "@/components/layout/Footer";

export default function Home() {
  return (
    <main className="lg:pl-20">
      <div data-theme="dark">
        <Hero />
      </div>
      <div data-theme="light">
        <About />
      </div>
      <div data-theme="dark">
        <Classes />
      </div>
      <div data-theme="light">
        <Events />
      </div>
      <div data-theme="dark">
        <Gallery />
      </div>
      <div data-theme="light">
        <Contact />
      </div>
      <Footer />
    </main>
  );
}
