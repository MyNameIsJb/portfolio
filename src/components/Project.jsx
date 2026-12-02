import { useState } from "react";
import Section from "./Section";
import Reveal from "./Reveal";
import SpotlightCard from "./SpotlightCard";
import CountUp from "./CountUp";
import { project } from "../data";

function ProjectShot() {
  const [failed, setFailed] = useState(false);

  return (
    <div className="overflow-hidden rounded-2xl border border-white/10 bg-gray-900 shadow-2xl shadow-blue-950/40">
      <div className="flex items-center gap-2 border-b border-white/10 px-4 py-3">
        <span className="size-2.5 rounded-full bg-red-400/70" />
        <span className="size-2.5 rounded-full bg-amber-400/70" />
        <span className="size-2.5 rounded-full bg-emerald-400/70" />
        <span className="ml-3 truncate rounded-md bg-gray-800 px-3 py-1 text-xs text-gray-400">
          ambagpm.vercel.app
        </span>
      </div>

      {failed ? (
        <div className="flex aspect-video items-center justify-center p-6 text-center text-sm text-gray-500">
          Save a screenshot of the board as public/ambag-board.png
        </div>
      ) : (
        <img
          src="/ambag-board.png"
          alt="Ambag PM kanban board with tasks in three columns"
          className="w-full"
          onError={() => setFailed(true)}
        />
      )}
    </div>
  );
}

export default function Project() {
  return (
    <Section id="project" eyebrow="Featured project" title={project.name}>
      <div className="grid items-center gap-10 lg:grid-cols-2">
        <Reveal>
          <p className="text-xl font-semibold text-blue-300">
            {project.tagline}
          </p>
          <p className="mt-4 leading-relaxed text-gray-400">
            {project.description}
          </p>

          <div className="mt-6 flex flex-wrap gap-3">
            <a
              href={project.live}
              target="_blank"
              rel="noreferrer"
              className="rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-medium text-on-accent shadow-lg shadow-blue-600/25 transition-colors hover:bg-blue-500"
            >
              Live demo ↗
            </a>
            <a
              href={project.repo}
              target="_blank"
              rel="noreferrer"
              className="rounded-lg border border-white/15 px-5 py-2.5 text-sm font-medium text-gray-200 transition-colors hover:bg-white/5"
            >
              Source code ↗
            </a>
          </div>

          <div className="mt-8 grid grid-cols-3 gap-3">
            {project.stats.map((stat) => (
              <div
                key={stat.label}
                className="rounded-xl border border-white/10 bg-gray-900/60 p-4"
              >
                <p className="text-xl font-bold text-white">
                  {typeof stat.value === "number" ? (
                    <CountUp value={stat.value} />
                  ) : (
                    stat.value
                  )}
                </p>
                <p className="mt-0.5 text-xs text-gray-400">{stat.label}</p>
              </div>
            ))}
          </div>
        </Reveal>

        <Reveal delay={0.15}>
          <ProjectShot />
        </Reveal>
      </div>

      <div className="mt-16 grid gap-10 lg:grid-cols-2">
        <Reveal>
          <h3 className="text-lg font-semibold text-white">What it does</h3>
          <ul className="mt-4 space-y-3">
            {project.features.map((feature) => (
              <li key={feature} className="flex gap-3 text-gray-400">
                <span className="mt-2 size-1.5 shrink-0 rounded-full bg-blue-400"></span>
                <span>{feature}</span>
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal delay={0.1}>
          <h3 className="text-lg font-semibold text-white">Built with</h3>
          <ul className="mt-4 flex flex-wrap gap-2">
            {project.stack.map((tech) => (
              <li
                key={tech}
                className="rounded-full border border-blue-500/20 bg-blue-500/10 px-3 py-1 text-sm text-blue-200"
              >
                {tech}
              </li>
            ))}
          </ul>

          <div className="mt-8 rounded-2xl border border-white/10 bg-gray-900/60 p-5">
            <h4 className="font-semibold text-white">Try it yourself</h4>
            <p className="mt-2 text-sm leading-relaxed text-gray-400">
              {project.tryIt}
            </p>
            {project.demo && (
              <p className="mt-3 rounded-lg bg-gray-800 px-3 py-2 font-mono text-xs text-gray-300">
                {project.demo.email} / {project.demo.password}
              </p>
            )}
            <a
              href={project.login}
              target="_blank"
              rel="noreferrer"
              className="mt-4 inline-block text-sm font-medium text-blue-400 transition-colors hover:text-blue-300"
            >
              Open the sign-in page ↗
            </a>
          </div>
        </Reveal>
      </div>

      <div className="mt-16">
        <Reveal>
          <h3 className="text-lg font-semibold text-white">
            Challenges I solved
          </h3>
        </Reveal>

        <div className="mt-6 grid gap-5 md:grid-cols-2">
          {project.challenges.map((challenge, index) => (
            <Reveal
              key={challenge.title}
              delay={index * 0.08}
              className="h-full"
            >
              <SpotlightCard className="h-full rounded-2xl border border-white/10 bg-gray-900/60 p-6 transition duration-300 hover:-translate-y-1 hover:border-blue-500/40">
                <span className="font-mono text-sm text-blue-400">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h4 className="mt-2 font-semibold text-white">
                  {challenge.title}
                </h4>
                <p className="mt-2 text-sm leading-relaxed text-gray-400">
                  {challenge.text}
                </p>
              </SpotlightCard>
            </Reveal>
          ))}
        </div>
      </div>
    </Section>
  );
}
