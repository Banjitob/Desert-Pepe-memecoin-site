import { motion } from "framer-motion";

const phases = [
  {
    phase: "Phase 1",
    title: "The Awakening",
    emoji: "🌵",
    items: ["🌵 Launch in the desert", "🐸 Gather early Pepes"],
    color: "border-amber-500/40",
    glow: "bg-amber-500/10",
  },
  {
    phase: "Phase 2",
    title: "The Expansion",
    emoji: "🔥",
    items: ["🔥 Community expansion", "📈 First pumps"],
    color: "border-orange-500/40",
    glow: "bg-orange-500/10",
  },
  {
    phase: "Phase 3",
    title: "The Legend",
    emoji: "💎",
    items: ["💎 Legendary holders", "🏜️ Desert domination"],
    color: "border-green-500/40",
    glow: "bg-green-500/10",
  },
  {
    phase: "Phase 4",
    title: "The Moon",
    emoji: "🚀",
    items: ["🚀 Meme history", "🌕 To the moon"],
    color: "border-purple-500/40",
    glow: "bg-purple-500/10",
  },
];

export default function RoadmapSection() {
  return (
    <section id="roadmap" className="relative bg-gradient-to-b from-black via-[#050505] to-black py-24 px-4 overflow-hidden">
      <div className="absolute top-1/3 left-0 w-[400px] h-[400px] bg-amber-500/5 rounded-full blur-[150px]" />

      <div className="max-w-4xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <span className="text-6xl mb-6 block">🗺️</span>
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-black text-transparent bg-clip-text bg-gradient-to-r from-amber-300 via-green-400 to-purple-400 mb-4">
            Desert Roadmap
          </h2>
          <p className="text-stone-400 text-lg">The path to legendary status</p>
        </motion.div>

        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-6 sm:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-amber-500/40 via-green-500/40 to-purple-500/40 hidden sm:block" />

          <div className="space-y-8 sm:space-y-12">
            {phases.map((phase, i) => (
              <motion.div
                key={phase.phase}
                initial={{ opacity: 0, x: i % 2 === 0 ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.15 * i }}
                className={`relative sm:flex items-center ${i % 2 === 0 ? "sm:flex-row" : "sm:flex-row-reverse"}`}
              >
                {/* Dot on timeline */}
                <div className="hidden sm:block absolute left-1/2 -translate-x-1/2 w-4 h-4 rounded-full bg-green-400 border-4 border-black z-10" />

                <div className={`sm:w-1/2 ${i % 2 === 0 ? "sm:pr-12 sm:text-right" : "sm:pl-12"}`}>
                  <motion.div
                    whileHover={{ scale: 1.03, y: -4 }}
                    className={`${phase.glow} border ${phase.color} rounded-2xl p-6 sm:p-8 backdrop-blur-sm transition-all`}
                  >
                    <div className="flex items-center gap-3 mb-4" style={{ justifyContent: i % 2 === 0 ? "flex-end" : "flex-start" }}>
                      <span className="text-3xl">{phase.emoji}</span>
                      <div>
                        <span className="text-stone-500 text-xs font-bold uppercase tracking-wider">{phase.phase}</span>
                        <h3 className="text-green-400 font-black text-xl">{phase.title}</h3>
                      </div>
                    </div>
                    <ul className={`space-y-2 ${i % 2 === 0 ? "sm:text-right" : ""}`}>
                      {phase.items.map((item) => (
                        <li key={item} className="text-stone-300 text-base">{item}</li>
                      ))}
                    </ul>
                  </motion.div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}