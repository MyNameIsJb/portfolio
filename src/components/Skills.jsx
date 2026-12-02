import { skills } from "../data";
import Reveal from "./Reveal";
import SpotlightCard from "./SpotlightCard";
import Section from "./Section";

export default function Skills() {
  return (
    <Section id="skills" eyebrow="Skills" title="What I work with">
      <div className="grid gap-5 sm:grid-cols-2">
        {skills.map((group, index) => (
          <Reveal key={group.title} delay={index * 0.08} className="h-full">
            <SpotlightCard className="h-full rounded-2xl border border-white/10 bg-gray-900/60 p-6 transition duration-300 hover:-translate-y-1 hover:border-blue-500/40">
              <h3 className="font-semibold text-white">{group.title}</h3>
              <ul className="mt-4 flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <li
                    key={item}
                    className="rounded-full border border-white/10 bg-gray-800/70 px-3 py-1 text-sm text-gray-300"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </SpotlightCard>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
