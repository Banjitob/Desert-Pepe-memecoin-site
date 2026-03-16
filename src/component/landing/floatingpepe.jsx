import { motion } from "framer-motion";

const pepes = [
  { emoji: "🐸", size: "text-3xl", delay: 0, duration: 18, x: "5%" },
  { emoji: "🌵", size: "text-2xl", delay: 3, duration: 22, x: "15%" },
  { emoji: "🐸", size: "text-4xl", delay: 6, duration: 16, x: "30%" },
  { emoji: "🏜️", size: "text-2xl", delay: 1, duration: 20, x: "45%" },
  { emoji: "🐸", size: "text-3xl", delay: 8, duration: 19, x: "60%" },
  { emoji: "💎", size: "text-2xl", delay: 4, duration: 21, x: "75%" },
  { emoji: "🐸", size: "text-5xl", delay: 2, duration: 17, x: "85%" },
  { emoji: "🚀", size: "text-3xl", delay: 5, duration: 23, x: "92%" },
];

export default function FloatingPepes() {
  return (
    <div className="fixed inset-0 pointer-events-none z-10 overflow-hidden">
      {pepes.map((p, i) => (
        <motion.div
          key={i}
          className={`absolute ${p.size} opacity-15`}
          style={{ left: p.x }}
          initial={{ y: "110vh", rotate: 0 }}
          animate={{ y: "-10vh", rotate: 360 }}
          transition={{
            duration: p.duration,
            delay: p.delay,
            repeat: Infinity,
            ease: "linear",
          }}
        >
          {p.emoji}
        </motion.div>
      ))}
    </div>
  );
}