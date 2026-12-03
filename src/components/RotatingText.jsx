import { useEffect, useState } from "react";
import { useReducedMotion } from "motion/react";

export default function RotatingText({ words = [], interval = 2400 }) {
  const reduce = useReducedMotion();
  const [state, setState] = useState({ current: 0, previous: -1 });

  useEffect(() => {
    if (reduce || words.length < 2) return undefined;

    const timer = setInterval(() => {
      setState((s) => ({
        current: (s.current + 1) % words.length,
        previous: s.current,
      }));
    }, interval);

    return () => clearInterval(timer);
  }, [reduce, words.length, interval]);

  if (words.length === 0) return null;

  return (
    <span className="inline-grid align-bottom text-blue-400">
      {words.map((word, index) => {
        const isCurrent = index === state.current;
        const isPrevious = index === state.previous;

        return (
          <span
            key={word}
            aria-hidden={!isCurrent}
            className={`col-start-1 row-start-1 transition duration-500 ease-out ${
              isCurrent
                ? "translate-y-0 opacity-100"
                : isPrevious
                  ? "-translate-y-3 opacity-0"
                  : "translate-y-3 opacity-0"
            }`}
          >
            {word}
          </span>
        );
      })}
    </span>
  );
}
