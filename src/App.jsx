import About from "./components/About";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import Hero from "./components/Hero";
import Navbar from "./components/Navbar";
import Next from "./components/Next";
import Project from "./components/Project";
import Skills from "./components/Skills";

export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Skills />
        <Project />
        <Next />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
