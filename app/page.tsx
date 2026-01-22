import Hero from "@/components/Hero";
import About from "@/components/About";
import Skills from "@/components/Skills";
import GitHubContributions from "@/components/GitHubContributions";
import Projects from "@/components/Projects";
import Experience from "@/components/Experience";
import Education from "@/components/Education";
import Contact from "@/components/Contact";

export default function Home() {
  return (
    <>
      <Hero />
      <About />
      <Skills />
      <GitHubContributions />
      <Experience />
      <Projects />
      <Education />
      <Contact />
    </>
  );
}
