import { Web3Provider } from "./lib/web3";
import { Navbar } from "./components/Navbar";
import { Hero } from "./components/Hero";
import { MintSection } from "./components/MintSection";
import { NFTGallery } from "./components/NFTGallery";
import { Sparkles } from "lucide-react";

export default function App() {
  return (
    <Web3Provider>
      <div className="min-h-screen selection:bg-blue-500 selection:text-white">
        <Navbar />
        <main>
          <Hero />
          <MintSection />
          <NFTGallery />
          
          <section id="roadmap" className="py-24 px-6">
            <div className="max-w-4xl mx-auto glass p-12 rounded-[3rem]">
              <h2 className="text-4xl font-bold mb-12 text-center italic">Project Roadmap</h2>
              <div className="space-y-12">
                {[
                  { phase: "01", title: "Genesis Launch", desc: "Release of 10,000 unique cosmic Sentinels on Base network." },
                  { phase: "02", title: "Lore Expansion", desc: "AI-driven backstory generation for every individual NFT owner." },
                  { phase: "03", title: "Vibe DAO", desc: "Community governance for treasury management and future drops." },
                  { phase: "04", title: "Cosmic Metaverse", desc: "3D avatars and integration with leading virtual worlds." }
                ].map((item, i) => (
                  <div key={i} className="flex gap-8 group">
                    <div className="text-6xl font-black text-blue-600/20 group-hover:text-blue-500 transition-colors leading-none italic">{item.phase}</div>
                    <div>
                      <h3 className="text-2xl font-bold mb-2">{item.title}</h3>
                      <p className="text-gray-400 leading-relaxed">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>
        </main>

        <footer className="py-12 border-t border-white/5 px-6">
          <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
            <div className="flex items-center gap-3">
              <Sparkles className="text-blue-500" size={24} />
              <span className="font-bold">BaseVibe © 2026</span>
            </div>
            <div className="flex gap-8 text-sm text-gray-500 uppercase tracking-widest">
              <a href="#" className="hover:text-white transition-colors">Twitter</a>
              <a href="#" className="hover:text-white transition-colors">Discord</a>
              <a href="#" className="hover:text-white transition-colors">Contract</a>
            </div>
          </div>
        </footer>
      </div>
    </Web3Provider>
  );
}
