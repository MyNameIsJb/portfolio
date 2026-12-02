import Section from "./Section";
import Reveal from "./Reveal";
import { profile } from "../data";

export default function Contact() {
  return (
    <Section id="contact" eyebrow="Contact" title="Let's talk">
      <Reveal>
        <div className="rounded-3xl border border-white/10 bg-linear-to-br from-blue-600/15 to-indigo-600/10 p-8 text-center md:p-12">
          <p className="mx-auto max-w-xl text-lg text-gray-300">
            If you would like to talk about web development, a project, or how I
            built Ambag PM, I would be glad to hear from you.
          </p>

          <a
            href={`mailto:${profile.email}`}
            className="mt-8 inline-block break-all rounded-lg bg-blue-600 px-6 py-3 text-sm font-medium text-on-accent shadow-lg shadow-blue-600/25 transition-colors hover:bg-blue-500"
          >
            {profile.email}
          </a>

          <div className="mt-6 flex justify-center gap-6 text-sm text-gray-400">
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
          </div>
        </div>
      </Reveal>
    </Section>
  );
}
