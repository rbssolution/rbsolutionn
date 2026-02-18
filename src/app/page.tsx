import Hero from "@/components/sections/Hero";
import Services from "@/components/sections/Services";
import Industries from "@/components/sections/Industries";
import About from "@/components/sections/About";
import Testimonials from "@/components/sections/Testimonials";

export default function Home() {
  return (
    <main className="flex flex-col min-h-screen bg-background w-full overflow-hidden">
      <Hero />
      <About />
      <Services />
      <Industries />
      <Testimonials />
    </main>
  );
}
