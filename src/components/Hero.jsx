import { motion, useReducedMotion } from "motion/react";
import MiniBoard from "./MiniBoard";
import Reveal from "./Reveal";
import RotatingText from "./RotatingText";
import { profile } from "../data";

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12 } },
};

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

export default function Hero() {
  const reduce = useReducedMotion();

  return (
    <section
      id="top"
      className="relative flex min-h-screen items-center overflow-hidden px-5 pb-16 pt-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div className="dot-grid absolute inset-0 opacity-[0.1]" />
        <div className="animate-float absolute -top-24 left-1/4 size-96 rounded-full bg-blue-600/20 blur-3xl" />
        <div className="animate-float-slow absolute right-0 top-40 size-96 rounded-full bg-indigo-500/15 blur-3xl" />
      </div>

      <div className="relative mx-auto grid w-full max-w-6xl items-center gap-14 lg:grid-cols-2">
        <motion.div
          variants={container}
          initial={reduce ? "show" : "hidden"}
          animate="show"
        >
          <motion.p
            variants={item}
            className="inline-flex items-center gap-2 rounded-full border border-blue-500/30 bg-blue-500/10 px-3 py-1 text-xs font-medium text-blue-300"
          >
            <span className="size-1.5 rounded-full bg-blue-400" />
            {profile.badge}
          </motion.p>

          <motion.h1
            variants={item}
            className="mt-6 text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl"
          >
            {profile.name}
          </motion.h1>

          <motion.p
            variants={item}
            className="mt-4 text-xl font-semibold text-gray-200 sm:text-2xl"
          >
            I build <RotatingText words={profile.roles} />
          </motion.p>

          <motion.p
            variants={item}
            className="mt-3 bg-linear-to-r from-blue-400 to-indigo-400 bg-clip-text text-base font-medium text-transparent sm:text-lg"
          >
            {profile.tagline}
          </motion.p>

          <motion.p
            variants={item}
            className="mt-5 max-w-xl text-base leading-relaxed text-gray-400 sm:text-lg"
          >
            {profile.intro}
          </motion.p>

          <motion.div variants={item} className="mt-8 flex flex-wrap gap-3">
            <a
              href="#project"
              className="rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-medium text-on-accent shadow-lg shadow-blue-600/25 transition-colors hover:bg-blue-500"
            >
              View my project
            </a>
            <a
              href="#contact"
              className="rounded-lg border border-white/15 px-5 py-2.5 text-sm font-medium text-gray-200 transition-colors hover:bg-white/5"
            >
              Get in touch
            </a>
          </motion.div>

          <motion.div
            variants={item}
            className="mt-8 flex flex-wrap gap-6 text-sm text-gray-400"
          >
            <a
              href={profile.github}
              target="_blank"
              rel="noreferrer"
              className="transition-colors hover:text-white"
            >
              GitHub ↗
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noreferrer"
              className="transition-colors hover:text-white"
            >
              LinkedIn ↗
            </a>
            <a
              href={`mailto:${profile.email}`}
              className="transition-colors hover:text-white"
            >
              Email
            </a>
          </motion.div>
        </motion.div>

        <Reveal delay={0.3}>
          <MiniBoard />
        </Reveal>
      </div>
    </section>
  );
}
