import { useState } from "react";
import { Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const links = [
  { label: "About", href: "#about" },
  { label: "Token", href: "#token" },
  { label: "Community", href: "#community" },
  { label: "Roadmap", href: "#roadmap" },
  { label: "Buy", href: "#buy" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-black/80 backdrop-blur-md border-b border-green-500/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between h-16">
        <a href="#" className="flex items-center gap-2">
          <img
            src="https://media.base44.com/images/public/69b7e9c1cca911ccc897bd88/2b406b81b_IMG_20260316_124320_4791.jpg"
            alt="Desert Pepe Logo"
            className="w-9 h-9 rounded-full object-cover border-2 border-green-500/50"
          />
          <span className="font-black text-lg text-green-400 tracking-wider">DESERT PEPE</span>
        </a>

        <div className="hidden md:flex items-center gap-8">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-sm font-semibold text-stone-300 hover:text-green-400 transition-colors"
            >
              {l.label}
            </a>
          ))}
          <a
            href="https://pump.fun/coin/CsHpPCXpRyARWzzpnZu11xmDwRezEtytEHHcET24pump"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-green-500 hover:bg-green-400 text-black font-bold text-sm px-5 py-2 rounded-full transition-all hover:scale-105"
          >
            Buy $DSPP
          </a>
        </div>

        <button className="md:hidden text-green-400" onClick={() => setOpen(!open)}>
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-black/95 border-b border-green-500/20 overflow-hidden"
          >
            <div className="px-4 py-4 flex flex-col gap-3">
              {links.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="text-stone-300 hover:text-green-400 font-semibold py-2 transition-colors"
                >
                  {l.label}
                </a>
              ))}
              <a
                href="https://pump.fun/coin/CsHpPCXpRyARWzzpnZu11xmDwRezEtytEHHcET24pump"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-green-500 text-black font-bold text-center py-3 rounded-full mt-2"
              >
                Buy $DSPP
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}