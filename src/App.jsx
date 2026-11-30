import Navbar from "./components/Navbar";

const sections = ["top", "about", "skills", "project", "next", "contact"];

export default function App() {
  return (
    <>
      <Navbar />
      <main>
        {sections.map((id) => (
          <section
            key={id}
            id={id}
            className="flex min-h-screen scroll-mt-24 items-center justify-center border-b border-white/5 pt-20 text-2xl font-semibold text-gray-500"
          >
            #{id}
          </section>
        ))}
      </main>
    </>
  );
}
