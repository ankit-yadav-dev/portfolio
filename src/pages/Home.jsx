import Hero from "../components/Hero";
import About from "../components/About";
import Experience from "../components/Experience";
import Skills from "../components/Skills";
import Projects from "../components/Projects";
import Education from "../components/Education";
import Contact from "../components/Contact";
import SceneBackdrop from "../components/SceneBackdrop";

export default function Home() {
  return (
    <main id="main-content">
      <SceneBackdrop />
      <Hero />
      <Skills />
      <Experience />
      <Projects />
      <About />
      <Education />
      <Contact />
    </main>
  );
}
