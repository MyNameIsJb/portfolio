import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";

// A round button that appears after you scroll down and jumps back to the top.
export default function BackToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 600);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.a
          href="#top"
          aria-label="Back to top"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 16 }}
          transition={{ duration: 0.2 }}
          className="fixed bottom-6 right-6 z-40 grid size-11 place-items-center rounded-full border border-white/10 bg-gray-900/80 text-lg text-white shadow-lg backdrop-blur transition-colors hover:border-blue-500/50 hover:text-blue-400"
        >
          ↑
        </motion.a>
      )}
    </AnimatePresence>
  );
}
