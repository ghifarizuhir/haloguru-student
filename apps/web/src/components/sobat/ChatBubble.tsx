import { motion } from "motion/react";

export function ChatBubble({
  peran,
  isi,
}: {
  peran: "siswa" | "sobat";
  isi: string;
}) {
  const isSobat = peran === "sobat";
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      className={`flex ${isSobat ? "justify-start" : "justify-end"}`}
    >
      <div
        className={`max-w-[80%] rounded-2xl px-3.5 py-2.5 text-sm font-medium ${
          isSobat
            ? "rounded-tl-sm border border-line bg-white text-ink"
            : "rounded-tr-sm bg-accent text-white"
        }`}
      >
        {isi}
      </div>
    </motion.div>
  );
}
