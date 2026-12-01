import Hero from "./components/Hero";
import Navbar from "./components/Navbar";

const placeholders = ["about", "skills", "project", "next", "contact"];

export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        {placeholders.map((id) => (
          <section
            key={id}
            id={id}
            className="flex min-h-screen scroll-mt-24 items-center justify-center border-t border-white/5 text-2xl font-semibold text-gray-500"
          >
            #{id}
          </section>
        ))}
      </main>
    </>
  );
}
