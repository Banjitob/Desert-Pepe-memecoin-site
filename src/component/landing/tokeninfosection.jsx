import { motion } from "framer-motion";
import { Copy, Check, ExternalLink } from "lucide-react";
import { useState } from "react";

const CONTRACT = "CsHpPCXpRyARWzzpnZu11xmDwRezEtytEHHcET24pump";

const cards = [
  { label: "Token Name", value: "Desert Pepe", emoji: "🐸" },
  { label: "Ticker", value: "$DSPP / $DSPP+", emoji: "💰" },
  { label: "Platform", value: "Pump.fun", emoji: "🔥" },
  { label: "Network", value: "Solana", emoji: "⚡" },
];

export default function TokenInfoSection() {
  const [copied, setCopied] = useState(false);

  const copyCA = () => {
    navigator.clipboard.writeText(CONTRACT);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section id="token" className="relative bg-black py-24 px-4 overflow-hidden">
      <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-green-500/5 rounded-full blur-[150px]" />

      <div className="max-w-5xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <span className="text-6xl mb-6 block">💎</span>
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-black text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-amber-300">
            Token Info
          </h2>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
          {cards.map((card, i) => (
            <motion.div
              key={card.label}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 * i }}
              whileHover={{ scale: 1.03, y: -4 }}
              className="bg-gradient-to-br from-stone-900/90 to-black border border-green-500/20 rounded-2xl p-6 text-center hover:border-green-500/40 transition-all"
            >
              <span className="text-3xl block mb-3">{card.emoji}</span>
              <p className="text-stone-500 text-xs font-bold uppercase tracking-wider mb-1">{card.label}</p>
              <p className="text-green-400 font-black text-lg">{card.value}</p>
            </motion.div>
          ))}
        </div>

        {/* Contract Address Card */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="bg-gradient-to-br from-stone-900/90 to-black border border-green-500/30 rounded-2xl p-6 sm:p-8"
        >
          <p className="text-stone-500 text-xs font-bold uppercase tracking-wider mb-3">Contract Address</p>
          <div className="flex items-center gap-3 flex-wrap">
            <code className="text-green-400 font-mono text-sm sm:text-base break-all flex-1">
              {CONTRACT}
            </code>
            <button
              onClick={copyCA}
              className="bg-green-500/20 hover:bg-green-500/30 text-green-400 p-2.5 rounded-xl transition-all flex-shrink-0"
            >
              {copied ? <Check size={20} /> : <Copy size={20} />}
            </button>
          </div>
          {copied && <p className="text-green-400 text-sm mt-2 font-semibold">Copied! 🐸</p>}

          <a
            href="https://pump.fun/coin/CsHpPCXpRyARWzzpnZu11xmDwRezEtytEHHcET24pump"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 mt-6 bg-green-500 hover:bg-green-400 text-black font-bold px-6 py-3 rounded-full transition-all hover:scale-105"
          >
            View on Pump.fun <ExternalLink size={16} />
          </a>
        </motion.div>
      </div>
    </section>
  );
}