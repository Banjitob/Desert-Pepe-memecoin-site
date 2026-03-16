import { motion } from "framer-motion";

const LOGO = "https://media.base44.com/images/public/69b7e9c1cca911ccc897bd88/2b406b81b_IMG_20260316_124320_4791.jpg";

const memes = [
  { title: "Desert Explorer", emoji: "🐸🏜️", desc: "Pepe discovers the desert", img: LOGO },
  { title: "Turban Pepe", emoji: "🐸🧣", desc: "Pepe wearing desert gear", img: LOGO },
  { title: "Camel Rider", emoji: "🐸🐪", desc: "Pepe riding through dunes", img: null },
  { title: "Treasure Hunter", emoji: "🐸💎", desc: "Pepe finds treasure in sand", img: LOGO },
  { title: "Oasis King", emoji: "🐸👑", desc: "Pepe rules the oasis", img: null },
  { title: "Sandstorm Survivor", emoji: "🐸🌪️", desc: "Pepe survives the storm", img: LOGO },
];

export default function MemeGallery() {
  return (
    <section className="relative bg-black py-24 px-4 overflow-hidden">
      <div className="max-w-6xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <span className="text-6xl mb-6 block">🎨</span>
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-black text-transparent bg-clip-text bg-gradient-to-r from-amber-300 to-green-400 mb-4">
            Meme Gallery
          </h2>
          <p className="text-stone-400 text-lg">Desert Pepe in all his glory</p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6">
          {memes.map((meme, i) => (
            <motion.div
              key={meme.title}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.08 * i }}
              whileHover={{ scale: 1.05, rotate: Math.random() > 0.5 ? 2 : -2 }}
              className="bg-gradient-to-br from-stone-900 to-stone-950 border border-green-500/20 rounded-2xl p-6 sm:p-8 text-center hover:border-green-500/50 transition-colors cursor-pointer group"
            >
              {meme.img ? (
                <motion.img
                  src={meme.img}
                  alt={meme.title}
                  className="w-full aspect-square object-cover rounded-xl mb-4"
                  animate={{ y: [0, -6, 0] }}
                  transition={{ duration: 3, repeat: Infinity, delay: i * 0.3 }}
                />
              ) : (
                <motion.div
                  className="text-5xl sm:text-6xl mb-4"
                  animate={{ y: [0, -8, 0] }}
                  transition={{ duration: 3, repeat: Infinity, delay: i * 0.3 }}
                >
                  {meme.emoji}
                </motion.div>
              )}
              <h3 className="text-green-400 font-black text-sm sm:text-base mb-1 group-hover:text-green-300 transition-colors">
                {meme.title}
              </h3>
              <p className="text-stone-500 text-xs sm:text-sm">{meme.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}