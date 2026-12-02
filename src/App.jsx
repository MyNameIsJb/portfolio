import ScrollProgress from "./components/ScrollProgress";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Marquee from "./components/Marquee";
import About from "./components/About";
import Skills from "./components/Skills";
import Project from "./components/Project";
import Next from "./components/Next";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import BackToTop from "./components/BackToTop";
import { marquee } from "./data";

export default function App() {
  return (
    <>
      <ScrollProgress />
      <Navbar />
      <main>
        <Hero />
        <Marquee items={marquee} />
        <About />
        <Skills />
        <Project />
        <Next />
        <Contact />
      </main>
      <Footer />
      <BackToTop />
    </>
  );
}
