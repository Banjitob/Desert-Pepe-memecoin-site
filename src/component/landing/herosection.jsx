import { motion } from "framer-motion";
import { Copy, Check } from "lucide-react";
import { useState } from "react";

const CONTRACT = "CsHpPCXpRyARWzzpnZu11xmDwRezEtytEHHcET24pump";

export default function HeroSection() {
  const [copied, setCopied] = useState(false);

  const copyCA = () => {
    navigator.clipboard.writeText(CONTRACT);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-black pt-16">
      {/* Animated desert dunes background */}
      <div className="absolute inset-0">
        <div className="absolute bottom-0 left-0 right-0 h-[40%]">
          <motion.div
            className="absolute bottom-0 left-0 right-0 h-full"
            style={{
              background: "linear-gradient(to top, #3D2B1F 0%, #5C3D2E 30%, transparent 100%)",
              borderRadius: "50% 50% 0 0 / 30% 30% 0 0",
            }}
            animate={{ scaleX: [1, 1.02, 1], y: [0, -5, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          />
          <motion.div
            className="absolute bottom-0 left-[-10%] right-[-10%] h-[80%]"
            style={{
              background: "linear-gradient(to top, #2A1A0E 0%, #4A3222 40%, transparent 100%)",
              borderRadius: "60% 40% 0 0 / 25% 35% 0 0",
            }}
            animate={{ scaleX: [1, 0.98, 1], y: [0, -3, 0] }}
            transition={{ duration: 8, repeat: Infinity, ease: "easeInOut", delay: 1 }}
          />
        </div>
        {/* Sand particles */}
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 rounded-full bg-amber-200/30"
            style={{ left: `${Math.random() * 100}%`, top: `${Math.random() * 100}%` }}
            animate={{
              x: [0, Math.random() * 100 - 50],
              y: [0, Math.random() * 50 - 25],
              opacity: [0, 0.6, 0],
            }}
            transition={{ duration: 3 + Math.random() * 4, repeat: Infinity, delay: Math.random() * 3 }}
          />
        ))}
        {/* Neon glow overlay */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-green-500/10 rounded-full blur-[150px]" />
      </div>

      <div className="relative z-20 text-center px-4 max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, type: "spring" }}
          className="mb-8"
        >
          <motion.img
            src="https://media.base44.com/images/public/69b7e9c1cca911ccc897bd88/2b406b81b_IMG_20260316_124320_4791.jpg"
            alt="Desert Pepe"
            className="w-48 h-48 sm:w-64 sm:h-64 mx-auto rounded-3xl object-cover border-4 border-green-500/40 shadow-[0_0_60px_rgba(0,255,65,0.25)]"
            animate={{ y: [0, -12, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          />
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-5xl sm:text-7xl md:text-8xl font-black text-transparent bg-clip-text bg-gradient-to-r from-green-400 via-yellow-300 to-green-400 leading-tight tracking-tight"
        >
          DESERT PEPE
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-green-400/80 font-mono text-lg sm:text-xl mt-2 mb-6"
        >
          ($DSPP)
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="text-stone-300 text-lg sm:text-xl md:text-2xl max-w-2xl mx-auto mb-10 leading-relaxed"
        >
          The frog that conquered the desert.
          <br />
          <span className="text-amber-300 font-semibold">Memes. Community. Legendary pumps.</span>
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.7 }}
          className="flex flex-wrap items-center justify-center gap-4 mb-10"
        >
          <a
            href="https://pump.fun/coin/CsHpPCXpRyARWzzpnZu11xmDwRezEtytEHHcET24pump"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-green-500 hover:bg-green-400 text-black font-black text-lg px-8 py-4 rounded-full transition-all hover:scale-105 hover:shadow-[0_0_30px_rgba(0,255,65,0.4)] active:scale-95"
          >
            🚀 Buy $DSPP
          </a>
          <a
            href="https://t.me/+zTjfNv-r10I2ZmZk"
            target="_blank"
            rel="noopener noreferrer"
            className="border-2 border-blue-400 text-blue-400 hover:bg-blue-400/10 font-bold text-lg px-8 py-4 rounded-full transition-all hover:scale-105"
          >
            ✈️ Join Telegram
          </a>
          <a
            href="https://x.com/desertpepe78080"
            target="_blank"
            rel="noopener noreferrer"
            className="border-2 border-stone-400 text-stone-300 hover:bg-stone-400/10 font-bold text-lg px-8 py-4 rounded-full transition-all hover:scale-105"
          >
            𝕏 Follow on X
          </a>
        </motion.div>

        {/* Contract address */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.9 }}
          className="inline-flex items-center gap-3 bg-black/60 border border-green-500/30 rounded-xl px-4 sm:px-6 py-3 backdrop-blur-sm"
        >
          <span className="text-stone-500 text-xs font-bold uppercase tracking-wider">CA:</span>
          <span className="text-green-400 font-mono text-xs sm:text-sm truncate max-w-[200px] sm:max-w-none">
            {CONTRACT}
          </span>
          <button
            onClick={copyCA}
            className="text-green-400 hover:text-green-300 transition-colors flex-shrink-0"
          >
            {copied ? <Check size={18} /> : <Copy size={18} />}
          </button>
        </motion.div>
        {copied && (
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-green-400 text-sm mt-2 font-semibold"
          >
            Copied! 🐸
          </motion.p>
        )}
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <div className="w-6 h-10 border-2 border-green-500/40 rounded-full flex justify-center pt-2">
          <div className="w-1.5 h-3 bg-green-400/60 rounded-full" />
        </div>
      </motion.div>
    </section>
  );
}