import { motion } from "framer-motion";
import { ExternalLink } from "lucide-react";

const steps = [
  { num: "01", emoji: "👻", title: "Install Phantom Wallet", desc: "Get the Phantom wallet extension or app" },
  { num: "02", emoji: "☀️", title: "Get SOL", desc: "Buy or transfer SOL to your wallet" },
  { num: "03", emoji: "🔄", title: "Swap for $DSPP", desc: "Swap your SOL for $DSPP on Pump.fun" },
  { num: "04", emoji: "⚔️", title: "Join the Desert Army", desc: "Welcome, Desert Legend!" },
];

export default function BuySection() {
  return (
    <section id="buy" className="relative bg-black py-24 px-4 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-t from-green-500/5 to-transparent" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[500px] bg-green-500/8 rounded-full blur-[180px]" />

      <div className="max-w-4xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <motion.span
            className="text-7xl block mb-6"
            animate={{ scale: [1, 1.1, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            🚀
          </motion.span>
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-black text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-amber-300 mb-4">
            Buy $DSPP
          </h2>
          <p className="text-stone-400 text-lg max-w-xl mx-auto">
            4 easy steps to join the desert revolution
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 gap-4 sm:gap-6 mb-12">
          {steps.map((step, i) => (
            <motion.div
              key={step.num}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.12 * i }}
              whileHover={{ scale: 1.03, y: -4 }}
              className="bg-gradient-to-br from-stone-900/90 to-black border border-green-500/20 rounded-2xl p-6 hover:border-green-500/40 transition-all"
            >
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0">
                  <div className="w-12 h-12 bg-green-500/20 rounded-xl flex items-center justify-center">
                    <span className="text-green-400 font-black text-sm">{step.num}</span>
                  </div>
                </div>
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-2xl">{step.emoji}</span>
                    <h3 className="text-white font-bold text-lg">{step.title}</h3>
                  </div>
                  <p className="text-stone-400 text-sm">{step.desc}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <a
            href="https://pump.fun/coin/CsHpPCXpRyARWzzpnZu11xmDwRezEtytEHHcET24pump"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 bg-gradient-to-r from-green-500 to-green-400 hover:from-green-400 hover:to-green-300 text-black font-black text-xl px-12 py-5 rounded-full transition-all hover:scale-105 hover:shadow-[0_0_60px_rgba(0,255,65,0.4)] active:scale-95"
          >
            Buy $DSPP on Pump.fun <ExternalLink size={22} />
          </a>
        </motion.div>
      </div>
    </section>
  );
}