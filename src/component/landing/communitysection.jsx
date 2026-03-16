import { motion } from "framer-motion";

const socials = [
  {
    name: "Telegram Community",
    emoji: "✈️",
    url: "https://t.me/+zTjfNv-r10I2ZmZk",
    color: "from-blue-500 to-blue-600",
    hoverGlow: "hover:shadow-[0_0_40px_rgba(59,130,246,0.3)]",
    desc: "Join the main group",
  },
  {
    name: "Early Community",
    emoji: "🌵",
    url: "https://t.me/DesertPepeCoin",
    color: "from-amber-500 to-amber-600",
    hoverGlow: "hover:shadow-[0_0_40px_rgba(245,158,11,0.3)]",
    desc: "For early believers",
  },
  {
    name: "X (Twitter)",
    emoji: "𝕏",
    url: "https://x.com/desertpepe78080",
    color: "from-stone-600 to-stone-700",
    hoverGlow: "hover:shadow-[0_0_40px_rgba(168,162,158,0.2)]",
    desc: "Follow for updates",
  },
];

export default function CommunitySection() {
  return (
    <section id="community" className="relative bg-gradient-to-b from-black via-[#050505] to-black py-24 px-4 overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-blue-500/5 rounded-full blur-[150px]" />

      <div className="max-w-4xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <span className="text-6xl mb-6 block">⚔️</span>
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-black text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-green-400 mb-4">
            Join the Desert Army
          </h2>
          <p className="text-stone-400 text-lg max-w-xl mx-auto">
            The strongest memecoin community in the digital desert awaits you.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-3 gap-6">
          {socials.map((s, i) => (
            <motion.a
              key={s.name}
              href={s.url}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.15 * i }}
              whileHover={{ scale: 1.05, y: -8 }}
              className={`bg-gradient-to-br ${s.color} rounded-3xl p-8 text-center text-white transition-all ${s.hoverGlow} cursor-pointer`}
            >
              <motion.span
                className="text-5xl block mb-4"
                animate={{ rotate: [0, -5, 5, 0] }}
                transition={{ duration: 3, repeat: Infinity, delay: i * 0.5 }}
              >
                {s.emoji}
              </motion.span>
              <h3 className="font-black text-xl mb-1">{s.name}</h3>
              <p className="text-white/70 text-sm">{s.desc}</p>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}