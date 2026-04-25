import { motion } from "motion/react";

const GALLERY_IMAGES = [
  "https://picsum.photos/seed/n1/600/600",
  "https://picsum.photos/seed/n2/600/600",
  "https://picsum.photos/seed/n3/600/600",
  "https://picsum.photos/seed/n4/600/600",
  "https://picsum.photos/seed/n5/600/600",
  "https://picsum.photos/seed/n6/600/600",
];

export function NFTGallery() {
  return (
    <section id="gallery" className="py-24 px-6 bg-white/[0.02]">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-5xl font-black mb-4 tracking-tighter uppercase italic">The Collection</h2>
          <div className="h-1 w-20 bg-blue-600 mx-auto" />
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-3 gap-6">
          {GALLERY_IMAGES.map((img, i) => (
            <motion.div
              key={i}
              whileHover={{ y: -10 }}
              className="group relative aspect-square rounded-3xl overflow-hidden border border-white/10"
            >
              <img 
                src={img} 
                alt={`NFT ${i}`} 
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-end p-6">
                <span className="text-blue-400 font-mono text-xs mb-1">RARITY: COSMIC</span>
                <h3 className="text-xl font-bold">Sentinel #{(i + 1243).toString(16).toUpperCase()}</h3>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
