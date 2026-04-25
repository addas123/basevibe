import { useState, useEffect } from "react";
import { useAccount, useWriteContract, useWaitForTransactionReceipt } from "wagmi";
import { parseEther } from "viem";
import { motion, AnimatePresence } from "motion/react";
import { Rocket, Shield, Zap, Sparkles, Loader2, CheckCircle2 } from "lucide-react";
import { generateNFTLore } from "@/src/lib/gemini";

// Mock ABI for demonstration - in a real app, users would provide their contract ABI
const MOCK_ABI = [
  {
    name: "mint",
    type: "function",
    stateMutability: "payable",
    inputs: [{ name: "quantity", type: "uint256" }],
    outputs: [],
  },
] as const;

const NFT_CONTRACT_ADDRESS = "0x0000000000000000000000000000000000000000"; // Placeholder

export function MintSection() {
  const { isConnected, address, chain } = useAccount();
  const [quantity, setQuantity] = useState(1);
  const [lore, setLore] = useState("");
  
  const { writeContract, data: hash, isPending, error } = useWriteContract();
  
  const { isLoading: isConfirming, isSuccess } = useWaitForTransactionReceipt({
    hash,
  });

  useEffect(() => {
    generateNFTLore(Math.floor(Math.random() * 9999)).then(setLore);
  }, []);

  const handleMint = () => {
    if (!isConnected || !address || !chain) return;
    
    try {
      writeContract({
        address: NFT_CONTRACT_ADDRESS as `0x${string}`,
        abi: MOCK_ABI,
        functionName: "mint",
        args: [BigInt(quantity)],
        value: parseEther((0.01 * quantity).toFixed(18)),
        account: address,
        chain: chain,
      });
    } catch (err) {
      console.error("Minting call failed:", err);
    }
  };

  return (
    <section id="mint" className="py-24 px-6 relative overflow-hidden">
      <div className="max-w-6xl mx-auto flex flex-col lg:flex-row items-center gap-16">
        {/* Visual Side */}
        <div className="flex-1 w-full">
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            className="relative"
          >
            <div className="absolute -inset-4 bg-blue-500/20 blur-3xl rounded-full" />
            <img 
              src="https://picsum.photos/seed/cosmic/800/800" 
              alt="NFT Preview" 
              className="w-full aspect-square object-cover rounded-3xl relative z-10 border border-white/10 shadow-2xl"
              referrerPolicy="no-referrer"
            />
            <div className="mt-8 glass p-6 rounded-2xl relative z-10">
              <div className="flex items-center gap-2 mb-2">
                <Sparkles size={16} className="text-blue-400" />
                <span className="text-xs font-mono text-blue-400 uppercase tracking-widest">AI Generated Lore</span>
              </div>
              <p className="text-gray-400 italic font-serif leading-relaxed">
                "{lore || "Focusing cosmic energies..."}"
              </p>
            </div>
          </motion.div>
        </div>

        {/* Action Side */}
        <div className="flex-1 max-w-xl">
          <motion.div
             initial={{ opacity: 0, x: 20 }}
             whileInView={{ opacity: 1, x: 0 }}
             className="mint-card"
          >
            <h2 className="text-4xl font-bold mb-4">Mint your <span className="text-blue-500 text-gradient">BaseVibe</span></h2>
            <p className="text-gray-400 mb-8">
              Join the elite ecosystem of cosmic Sentinels. Each NFT is a unique manifestation of energy on the Base network.
            </p>

            <div className="space-y-6">
              <div className="flex justify-between items-center p-4 bg-white/5 rounded-2xl border border-white/5">
                <span className="text-gray-400">Mint Price</span>
                <span className="font-mono font-bold text-xl">0.01 ETH</span>
              </div>

              <div className="flex items-center gap-4">
                <div className="flex-1 flex items-center justify-between p-4 bg-white/5 rounded-2xl border border-white/5">
                  <button 
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="w-10 h-10 flex items-center justify-center rounded-xl hover:bg-white/10 transition-colors"
                  >-</button>
                  <span className="text-2xl font-mono font-bold">{quantity}</span>
                  <button 
                    onClick={() => setQuantity(Math.min(10, quantity + 1))}
                    className="w-10 h-10 flex items-center justify-center rounded-xl hover:bg-white/10 transition-colors"
                  >+</button>
                </div>
                <div className="text-right">
                  <div className="text-xs text-gray-500 uppercase tracking-widest mb-1">Total</div>
                  <div className="text-xl font-mono text-blue-400">{(0.01 * quantity).toFixed(2)} ETH</div>
                </div>
              </div>

              <button 
                onClick={handleMint}
                disabled={!isConnected || isPending || isConfirming}
                className="w-full btn-primary h-16 text-xl group"
              >
                {isPending || isConfirming ? (
                  <Loader2 className="animate-spin mr-2" />
                ) : (
                  <Zap className="mr-2 group-hover:fill-current" />
                )}
                {!isConnected ? "Connect Wallet" : isPending ? "Confirming..." : isConfirming ? "Minting..." : "Mint Now"}
              </button>

              <AnimatePresence>
                {isSuccess && (
                  <motion.div 
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="p-4 bg-green-500/10 border border-green-500/20 rounded-2xl flex items-center gap-3 text-green-400"
                  >
                    <CheckCircle2 size={20} />
                    <span>Transaction successful! View on <a href={`https://basescan.org/tx/${hash}`} target="_blank" className="underline font-bold">Explorer</a></span>
                  </motion.div>
                )}
                {error && (
                  <motion.div 
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="p-4 bg-red-500/10 border border-red-500/20 rounded-2xl flex flex-col gap-1 text-red-400"
                  >
                    <div className="font-bold flex items-center gap-2 text-sm uppercase tracking-wider">
                      <Shield size={16} /> Minting Error
                    </div>
                    <span className="text-xs opacity-80 break-all">{error.message}</span>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <div className="mt-8 grid grid-cols-3 gap-4 border-t border-white/5 pt-8">
              <div className="text-center">
                <div className="text-blue-500 mb-2 flex justify-center"><Rocket size={20} /></div>
                <div className="text-[10px] text-gray-500 uppercase tracking-widest">Base L2</div>
              </div>
              <div className="text-center border-x border-white/5 px-2">
                <div className="text-blue-500 mb-2 flex justify-center"><Shield size={20} /></div>
                <div className="text-[10px] text-gray-500 uppercase tracking-widest">Verified</div>
              </div>
              <div className="text-center">
                <div className="text-blue-500 mb-2 flex justify-center"><Zap size={20} /></div>
                <div className="text-[10px] text-gray-500 uppercase tracking-widest">Rapid Gen</div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
