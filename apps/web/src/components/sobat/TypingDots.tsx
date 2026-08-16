import { motion } from "motion/react";

export function TypingDots() {
  return (
    <div
      className="flex items-center gap-1 px-1 py-2"
      aria-label="Sobat mengetik..."
    >
      {[0, 1, 2].map((i) => (
        <motion.span
          key={i}
          className="h-2 w-2 rounded-full bg-ink-soft"
          animate={{ y: [0, -4, 0] }}
          transition={{ repeat: Infinity, duration: 0.7, delay: i * 0.15 }}
        />
      ))}
    </div>
  );
}
