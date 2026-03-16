import { motion } from "framer-motion";

export default function Footer() {
  return (
    <footer className="relative bg-black border-t border-green-500/10 py-16 px-4">
      <div className="max-w-4xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <img
            src="https://media.base44.com/images/public/69b7e9c1cca911ccc897bd88/2b406b81b_IMG_20260316_124320_4791.jpg"
            alt="Desert Pepe"
            className="w-20 h-20 rounded-2xl object-cover mx-auto mb-4 border-2 border-green-500/30"
          />
          <h3 className="text-3xl font-black text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-amber-300 mb-8">
            DESERT PEPE
          </h3>

          <div className="flex items-center justify-center gap-6 mb-10">
            <a
              href="https://pump.fun/coin/CsHpPCXpRyARWzzpnZu11xmDwRezEtytEHHcET24pump"
              target="_blank"
              rel="noopener noreferrer"
              className="text-stone-400 hover:text-green-400 font-semibold transition-colors"
            >
              Pump.fun
            </a>
            <span className="text-stone-700">·</span>
            <a
              href="https://t.me/+zTjfNv-r10I2ZmZk"
              target="_blank"
              rel="noopener noreferrer"
              className="text-stone-400 hover:text-blue-400 font-semibold transition-colors"
            >
              Telegram
            </a>
            <span className="text-stone-700">·</span>
            <a
              href="https://x.com/desertpepe78080"
              target="_blank"
              rel="noopener noreferrer"
              className="text-stone-400 hover:text-white font-semibold transition-colors"
            >
              𝕏
            </a>
          </div>

          <div className="border-t border-stone-800 pt-8">
            <p className="text-stone-600 text-sm max-w-xl mx-auto leading-relaxed">
              This is a meme coin created for entertainment and community purposes. Always do your own research. 
              Not financial advice. Trade at your own risk.
            </p>
            <p className="text-stone-700 text-xs mt-4">
              © 2025 Desert Pepe. All rights reserved. 🏜️🐸
            </p>
          </div>
        </motion.div>
      </div>
    </footer>
  );
}