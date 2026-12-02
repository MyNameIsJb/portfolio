import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";

export default function RotatingText({ words, interval = 2400 }) {
  const reduce = useReducedMotion();
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (reduce) return undefined;

    const timer = setInterval(() => {
      setIndex((current) => (current + 1) % words.length);
    });

    return () => clearInterval(timer);
  }, [reduce, words.length, interval]);

  return (
    <span className="relative inline-flex h-[1.4em] overflow-hidden align-bottom">
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={words[index]}
          initial={{ y: "100%", opacity: 0 }}
          animate={{ y: "0%", opacity: 1 }}
          exit={{ y: "-100%", opacity: 0 }}
          transition={{ duration: 0.35, ease: "easeOut" }}
          className="inline-block text-blue-400"
        >
          {words[index]}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}
