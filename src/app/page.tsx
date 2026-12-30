import Navbar from "@/components/sections/navbar";
import Hero from "@/components/sections/hero";
import SystemsSection from "@/components/sections/systems";
import StackBento from "@/components/sections/stack-bento";
import ExperienceSection from "@/components/sections/experience";
import ContactSection from "@/components/sections/contact";

export default function Home() {
  return (
    <div className="min-h-screen bg-obsidian-bg text-slate-200">
      <Navbar />
      <main>
        <Hero />
        <SystemsSection />
        <StackBento />
        <ExperienceSection />
      </main>
      <ContactSection />
    </div>
  );
}
