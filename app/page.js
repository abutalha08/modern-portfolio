import { CustomCursor } from "@/components/CustomCursor";
import { ScrollProgress } from "@/components/ScrollProgress";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/sections/Hero";
import { About } from "@/sections/About";
import { Skills } from "@/sections/Skills";
import { Projects } from "@/sections/Projects";
import { Education } from "@/sections/Education";
import { Contact } from "@/sections/Contact";
import { Footer } from "@/components/Footer";
import { ScrollToTop } from "@/components/ScrollToTop";
import { SocialSidebar } from "@/components/SocialSidebar";
import { Particles } from "@/components/Particles";

export default function Home() {
  return (
    <main className="relative flex flex-col min-h-screen selection:bg-primary/30 selection:text-primary">
      <Particles />
      <ScrollProgress />
      <CustomCursor />
      <Navbar />
      <SocialSidebar />
      
      <div className="w-full xl:pl-[100px] 2xl:pl-[120px] transition-all duration-300">
        <Hero />
      <About />
      <Skills />
      <Projects />
        <Education />
        <Contact />
      </div>
      
      <Footer />
      <ScrollToTop />
    </main>
  );
}
