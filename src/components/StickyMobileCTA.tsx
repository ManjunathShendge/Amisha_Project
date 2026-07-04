"use client";

import { motion } from "framer-motion";

export default function StickyMobileCTA({ onBookDemo }: { onBookDemo: () => void }) {
  return (
    <motion.div
      initial={{ y: 100 }}
      animate={{ y: 0 }}
      transition={{ delay: 2, type: "spring", stiffness: 260, damping: 20 }}
      className="fixed bottom-0 left-0 right-0 z-40 lg:hidden bg-black/90 backdrop-blur-xl border-t border-white/10 px-4 py-3 shadow-2xl"
    >
      <button
        onClick={onBookDemo}
        className="w-full py-3.5 bg-warm-gold text-black font-bold rounded-full hover:bg-warm-gold-light transition-all animate-pulse-gold shadow-lg shadow-warm-gold/20"
      >
        Book Free Demo
      </button>
    </motion.div>
  );
}
