import { profile } from "../data";

export default function Footer() {
  return (
    <footer className="border-t border-white/5 px-5 py-8 text-center text-sm text-gray-500">
      <p>
        © {new Date().getFullYear()} {profile.name}. Built with React, Tailwind
        CSS and Motion.
      </p>
    </footer>
  );
}
