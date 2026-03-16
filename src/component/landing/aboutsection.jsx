import { motion } from "framer-motion";

const features = [
  { emoji: "👥", label: "Community" },
  { emoji: "🐸", label: "Memes" },
  { emoji: "🎲", label: "Degens" },
  { emoji: "🏆", label: "Early Adopters" },
];

export default function AboutSection() {
  return (
    <section id="about" className="relative bg-gradient-to-b from-black via-[#0a0a0a] to-black py-24 px-4 overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[500px] h-[300px] bg-amber-500/5 rounded-full blur-[120px]" />

      <div className="max-w-4xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <span className="text-6xl mb-6 block">🌵</span>
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-black text-transparent bg-clip-text bg-gradient-to-r from-amber-300 to-green-400 mb-6">
            What is Desert Pepe?
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="bg-gradient-to-br from-stone-900/80 to-black/80 border border-green-500/20 rounded-3xl p-8 sm:p-12 backdrop-blur-sm mb-12"
        >
          <p className="text-stone-300 text-lg sm:text-xl leading-relaxed mb-6">
            Desert Pepe is a <span className="text-green-400 font-bold">community-driven memecoin</span> born in the digital desert. Built for memes, pumps, and early believers.
          </p>
          <p className="text-amber-300 text-lg sm:text-xl font-semibold mb-8">
            Early holders become Desert Legends. 👑
          </p>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8">
            {features.map((f, i) => (
              <motion.div
                key={f.label}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.1 * i }}
                whileHover={{ scale: 1.05, y: -5 }}
                className="bg-black/60 border border-green-500/20 rounded-2xl p-5 text-center hover:border-green-500/50 transition-colors"
              >
                <span className="text-3xl block mb-2">{f.emoji}</span>
                <span className="text-stone-300 font-bold text-sm">{f.label}</span>
              </motion.div>
            ))}
          </div>

          <p className="text-stone-400 text-lg leading-relaxed">
            The desert quest has begun.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.4 }}
          className="text-center"
        >
          <p className="text-2xl sm:text-3xl font-black">
            <span className="text-amber-300">🌵 Join early.</span>
            <span className="mx-4 text-stone-600">·</span>
            <span className="text-green-400">🐸 Stay legendary.</span>
          </p>
        </motion.div>
      </div>
    </section>
  );
}