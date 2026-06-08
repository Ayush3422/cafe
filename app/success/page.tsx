"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { CheckCircle } from "lucide-react";

export default function SuccessPage() {
  return (
    <div className="min-h-screen bg-coffee-900 flex flex-col items-center justify-center text-center px-4 relative overflow-hidden">
      
      {/* Background Confetti/Particles can be added here */}
      
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ type: "spring", stiffness: 100, damping: 10 }}
        className="text-softGold mb-6"
      >
        <CheckCircle size={100} />
      </motion.div>

      <motion.h1 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="font-playfair text-5xl md:text-6xl text-warmOrange mb-4"
      >
        Thank You For Your Order ☕
      </motion.h1>

      <motion.p 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4 }}
        className="text-cream/80 text-lg mb-8 max-w-md"
      >
        We are preparing your order with love and care. Order #VB-9824
      </motion.p>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
        className="flex gap-4"
      >
        <button className="px-8 py-3 bg-white/10 backdrop-blur-md border border-white/20 text-cream rounded-full hover:bg-white/20 transition-all">
          Track Order
        </button>
        <Link href="/" className="px-8 py-3 bg-warmOrange text-coffee-900 font-semibold rounded-full hover:bg-softGold transition-all">
          Back to Home
        </Link>
      </motion.div>
    </div>
  );
}