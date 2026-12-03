import { useEffect, useState } from "react";
import { useReducedMotion } from "motion/react";

export default function TypingText({
  words = [],
  typeSpeed = 80,
  deleteSpeed = 45,
  pause = 1600,
}) {
  const reduce = useReducedMotion();
  const [wordIndex, setWordIndex] = useState(0);
  const [text, setText] = useState("");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    if (reduce || words.length === 0) return undefined;

    const word = words[wordIndex];
    let timer;

    if (!deleting && text === word) {
      timer = setTimeout(() => setDeleting(true), pause);
    } else if (deleting && text === "") {
      timer = setTimeout(() => {
        setDeleting(false);
        setWordIndex((index) => (index + 1) % words.length);
      }, 350);
    } else {
      timer = setTimeout(
        () => {
          setText(
            deleting
              ? word.slice(0, text.length - 1)
              : word.slice(0, text.length + 1),
          );
        },
        deleting ? deleteSpeed : typeSpeed,
      );
    }

    return () => clearTimeout(timer);
  }, [text, deleting, wordIndex, words, reduce, typeSpeed, deleteSpeed, pause]);

  if (words.length === 0) return null;

  const shown = reduce ? words[0] : text;

  return (
    <>
      <span className="sr-only">{words.join(", ")}</span>
      <span aria-hidden="true" className="text-blue-400">
        {shown}
        <span className="animate-blink ml-0.5 font-light">|</span>
      </span>
    </>
  );
}
