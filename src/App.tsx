import { motion, useReducedMotion } from "framer-motion";
import { About } from "./components/About";
import { Contact } from "./components/Contact";
import { Experience } from "./components/Experience";
import { Freelance } from "./components/Freelance";
import { Footer } from "./components/Footer";
import { Hero } from "./components/Hero";
import { Navbar } from "./components/Navbar";
import { Projects } from "./components/Projects";
import { Services } from "./components/Services";
import { Skills } from "./components/Skills";
import { Spatial } from "./components/Spatial";
import { MusicPlayer } from "./components/ui/MusicPlayer";
import { ScrollProgress } from "./components/ui/ScrollProgress";
import { TechMarquee } from "./components/ui/TechMarquee";

export default function App() {
  const reduceMotion = useReducedMotion();

  return (
    <>
      <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
        <div className="absolute -top-48 left-1/2 h-[560px] w-[900px] -translate-x-1/2">
          <motion.div
            animate={reduceMotion ? undefined : { scale: [1, 1.12, 1], opacity: [0.85, 0.55, 0.85] }}
            transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
            className="h-full w-full rounded-full bg-accent/[0.09] blur-[150px]"
          />
        </div>
        <motion.div
          animate={reduceMotion ? undefined : { x: [0, -40, 0], y: [0, 30, 0], opacity: [0.8, 1, 0.8] }}
          transition={{ duration: 24, repeat: Infinity, ease: "easeInOut" }}
          className="absolute right-[-15%] top-[35%] h-[420px] w-[520px] rounded-full bg-mint/[0.05] blur-[130px]"
        />
        <div className="absolute inset-x-0 top-0 h-[900px] bg-grid" />
      </div>

      <ScrollProgress />

      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[70] focus:rounded-lg focus:bg-accent focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-white"
      >
        Skip to content
      </a>

      <Navbar />

      <main id="main">
        <Hero />
        <TechMarquee />
        <About />
        <Skills />
        <Projects />
        <Spatial />
        <Services />
        <Freelance />
        <Experience />
        <Contact />
      </main>

      <Footer />

      <MusicPlayer />
    </>
  );
}
