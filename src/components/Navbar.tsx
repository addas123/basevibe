import { ConnectButton } from '@rainbow-me/rainbowkit';
import { Sparkles } from "lucide-react";
import { motion } from "motion/react";

export function Navbar() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 px-6 py-4">
      <div className="max-w-7xl mx-auto flex items-center justify-between glass px-6 py-3 rounded-full">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center shadow-lg shadow-blue-500/40">
            <Sparkles className="text-white" size={24} />
          </div>
          <span className="text-xl font-bold tracking-tighter">Base<span className="text-blue-500 italic">Vibe</span></span>
        </div>
        
        <div className="hidden md:flex items-center gap-8 text-sm font-medium text-gray-400">
          <a href="#mint" className="hover:text-blue-400 transition-colors">Mint</a>
          <a href="#gallery" className="hover:text-blue-400 transition-colors">Gallery</a>
          <a href="#roadmap" className="hover:text-blue-400 transition-colors">Roadmap</a>
        </div>

        <ConnectButton 
          accountStatus="avatar" 
          showBalance={false}
          chainStatus="icon"
        />
      </div>
    </nav>
  );
}
