import { about } from "../data";
import Reveal from "./Reveal";
import SpotlightCard from "./SpotlightCard";
import Section from "./Section";

export default function About() {
  return (
    <Section
      id="about"
      eyebrow="About"
      title="From framework-free PHP to the MERN stack"
    >
      <div className="grid gap-10 lg:grid-cols-2">
        <div className="space-y-5 text-lg leading-relaxed text-gray-400">
          {about.paragraphs.map((paragraph, index) => (
            <Reveal key={index} delay={index * 0.1}>
              <p>{paragraph}</p>
            </Reveal>
          ))}
        </div>

        <div className="grid gap-4 sm:grid-cols-3 lg:grid-cols-1">
          {about.highlights.map((highlight, index) => (
            <Reveal
              key={highlight.title}
              delay={index * 0.1}
              className="h-full"
            >
              <SpotlightCard className="h-full rounded-2xl border border-white/10 bg-gray-900/60 p-5 transition-colors hover:border-blue-500/40">
                <h3 className="font-semibold text-white">{highlight.title}</h3>
                <p className="mt-1 text-sm text-gray-400">{highlight.text}</p>
              </SpotlightCard>
            </Reveal>
          ))}
        </div>
      </div>
    </Section>
  );
}
