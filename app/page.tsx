import HeroSection from "@/components/hero-section"
import AboutSection from "@/components/about-section"
import SkillsSection from "@/components/skills-section"
import ProjectsSection from "@/components/projects-section"
import ContactSection from "@/components/contact-section"
import StructuredData from "@/components/structured-data"
import { AIAssistant } from "@/components/ai-assistant"
import { TechStackDNA } from "@/components/tech-stack-dna"

export default function Home() {
  return (
    <>
      <StructuredData />
      <AIAssistant />

      <main className="min-h-screen bg-background">
        <section id="home" className="pt-16">
          <HeroSection />
        </section>
        <section id="about">
          <AboutSection />
        </section>
        <section id="projects">
          <ProjectsSection />
        </section>
        <section id="skills">
          <SkillsSection />
        </section>
        <section className="py-32 px-4">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-5xl md:text-6xl font-bold mb-12 text-white text-center text-pretty">
              Tech Stack{" "}
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 to-violet-400">DNA</span>
            </h2>
            <TechStackDNA />
          </div>
        </section>
        <ContactSection />
      </main>
    </>
  )
}
