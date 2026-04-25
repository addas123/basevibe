import { motion } from "motion/react";
import { Sparkles, ArrowDown } from "lucide-react";

export function Hero() {
  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center pt-20 px-6">
      {/* Background Orbs */}
      <div className="absolute top-1/4 -left-20 w-96 h-96 bg-blue-600/20 blur-[120px] rounded-full" />
      <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-purple-600/20 blur-[120px] rounded-full" />

      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-center relative z-10"
      >
        <div className="inline-flex items-center gap-2 px-4 py-2 bg-blue-500/10 border border-blue-500/20 rounded-full text-blue-400 text-sm font-medium mb-6">
          <Sparkles size={14} />
          <span>The New Frontier on Base Network</span>
        </div>
        
        <h1 className="text-6xl md:text-8xl font-black mb-6 tracking-tight leading-none italic">
          BEYOND <br /> 
          <span className="text-blue-600 text-gradient">CONSCIOUSNESS</span>
        </h1>
        
        <p className="text-xl text-gray-400 max-w-2xl mx-auto mb-10">
          A generative NFT collection of 10,000 algorithmic anomalies traveling across the Base L2 ecosystem.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <a href="#mint" className="btn-primary min-w-[200px]">
            Mint Alpha Sentinel
          </a>
          <a href="#gallery" className="px-8 py-3 rounded-full border border-white/20 font-semibold hover:bg-white/5 transition-all">
            Explore Gallery
          </a>
        </div>
      </motion.div>

      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 1 }}
        className="absolute bottom-10 animate-bounce text-gray-500"
      >
        <ArrowDown />
      </motion.div>
    </section>
  );
}
