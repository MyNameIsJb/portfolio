import { motion, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState } from "react";

const COLUMNS = ["To Do", "In Progress", "Done"];

const PRIORITY = {
  high: "bg-red-400",
  medium: "bg-amber-400",
  low: "bg-gray-400",
};

const INITIAL_CARDS = [
  {
    id: "a",
    key: "AMB-1",
    title: "Design login screen",
    priority: "high",
    col: 0,
  },
  {
    id: "b",
    key: "AMB-2",
    title: "Set up CI pipeline",
    priority: "medium",
    col: 0,
  },
  {
    id: "c",
    key: "AMB-3",
    title: "Add task comments",
    priority: "medium",
    col: 1,
  },
  {
    id: "d",
    key: "AMB-4",
    title: "Deploy to Vercel",
    priority: "low",
    col: 2,
  },
];

export default function MiniBoard() {
  const reduce = useReducedMotion();
  const [cards, setCards] = useState(INITIAL_CARDS);
  const step = useRef(0);

  useEffect(() => {
    if (reduce) return undefined;

    const timer = setInterval(() => {
      const index = step.current % INITIAL_CARDS.length;
      step.current += 1;
      setCards((previous) =>
        previous.map((card, i) =>
          i === index
            ? { ...card, col: (card.col + 1) % COLUMNS.length }
            : card,
        ),
      );
    }, 2000);

    return () => clearInterval(timer);
  }, [reduce]);

  return (
    <div className="relative">
      <div
        aria-hidden="true"
        className="absolute -inset-4 rounded-3xl bg-blue-600/10 blur-2xl"
      />
      <div className="relative rounded-2xl border border-white/10 bg-gray-900/80 p-4 shadow-2xl backdrop-blur">
        <div className="mb-3 flex items-center justify-between text-xs text-gray-500">
          <span className="font-medium text-gray-300">Ambag PM</span>
          <span>Sprint board</span>
        </div>

        <div className="grid grid-cols-3 gap-2 sm:gap-3">
          {COLUMNS.map((title, colIndex) => {
            const columnCards = cards.filter((card) => card.col === colIndex);

            return (
              <div
                key={title}
                className="rounded-xl border border-white/5 bg-gray-950/60 p-2 sm:p-3"
              >
                <div className="mb-3 flex items-center justify-between text-[11px] font-medium text-gray-400 sm:text-xs">
                  <span className="truncate">{title}</span>
                  <span className="rounded-full bg-gray-800 px-1.5 py-0.5 font-mono">
                    {columnCards.length}
                  </span>
                </div>

                <div className="flex min-h-36 flex-col gap-2">
                  {columnCards.map((card) => (
                    <motion.div
                      key={card.id}
                      layout
                      layoutId={card.id}
                      transition={{
                        type: "spring",
                        stiffness: 350,
                        damping: 32,
                      }}
                      className="rounded-lg border border-white/10 bg-gray-800/80 p-2 shadow-sm sm:p-2.5"
                    >
                      <div className="flex items-start justify-between gap-1.5">
                        <p className="text-[11px] font-medium leading-snug text-white sm:text-xs">
                          {card.title}
                        </p>
                        <span
                          className={`mt-1 size-1.5 shrink-0 rounded-full ${PRIORITY[card.priority]}`}
                        />
                      </div>
                      <p className="mt-1.5 font-mono text-[10px] text-gray-500">
                        {card.key}
                      </p>
                    </motion.div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
