"use client";

import { motion } from "framer-motion";

function WhatsAppIcon({ size = 28 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="white"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path d="M12.001 2C6.478 2 2 6.477 2 12c0 1.762.464 3.484 1.345 5.001L2 22l5.116-1.342A9.96 9.96 0 0 0 12.001 22c5.523 0 10-4.477 10-10s-4.477-10-10-10zm0 18.062a8.03 8.03 0 0 1-4.09-1.115l-.293-.174-3.03.795.808-2.95-.191-.303A8.03 8.03 0 0 1 3.938 12c0-4.451 3.612-8.062 8.063-8.062S20.064 7.549 20.064 12s-3.612 8.062-8.063 8.062zm4.406-6.04c-.242-.121-1.432-.706-1.654-.787-.222-.081-.384-.121-.546.122-.161.242-.626.786-.767.947-.141.161-.283.181-.525.06-.242-.121-1.022-.377-1.947-1.202-.72-.642-1.206-1.435-1.347-1.677-.141-.242-.015-.373.106-.494.109-.108.242-.283.363-.424.121-.141.161-.242.242-.404.081-.161.04-.303-.02-.424-.06-.121-.546-1.316-.748-1.803-.197-.474-.397-.41-.546-.418-.141-.007-.303-.009-.465-.009-.161 0-.424.06-.646.303-.222.242-.848.828-.848 2.02s.868 2.344.988 2.505c.121.161 1.708 2.607 4.14 3.657.579.25 1.03.399 1.382.51.581.185 1.11.159 1.528.096.466-.07 1.432-.585 1.634-1.15.202-.566.202-1.05.141-1.15-.06-.101-.222-.161-.464-.283z" />
    </svg>
  );
}

export default function WhatsAppButton() {
  return (
    <motion.a
      href="https://wa.me/919999999999"
      target="_blank"
      rel="noopener noreferrer"
      initial={{ scale: 0 }}
      animate={{ scale: 1 }}
      transition={{ delay: 1.5, type: "spring", stiffness: 260, damping: 20 }}
      className="fixed bottom-6 right-6 z-50 w-14 h-14 bg-green-500 rounded-full flex items-center justify-center shadow-2xl shadow-green-500/30 hover:shadow-green-500/50 hover:scale-110 transition-all duration-300"
      aria-label="Chat on WhatsApp"
    >
      <WhatsAppIcon size={26} />
    </motion.a>
  );
}