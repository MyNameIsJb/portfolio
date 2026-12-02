import Section from "./Section";
import Reveal from "./Reveal";
import SpotlightCard from "./SpotlightCard";
import { next } from "../data";

export default function Next() {
  return (
    <Section id="next" eyebrow="Roadmap" title="What I'm building next">
      <div className="grid gap-5 sm:grid-cols-2">
        {next.map((entry, index) => (
          <Reveal key={entry.title} delay={index * 0.08} className="h-full">
            <SpotlightCard className="h-full rounded-2xl border border-dashed border-white/15 bg-gray-900/40 p-6 transition-colors hover:border-blue-500/40">
              <span className="rounded-full bg-blue-500/10 px-2.5 py-0.5 text-xs font-medium text-blue-300">
                Planned
              </span>
              <h3 className="mt-3 font-semibold text-white">{entry.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-gray-400">
                {entry.text}
              </p>
            </SpotlightCard>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
