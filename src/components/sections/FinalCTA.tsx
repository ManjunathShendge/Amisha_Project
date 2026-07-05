"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import Image from "next/image";

export default function FinalCTA({ onBookDemo }: { onBookDemo: () => void }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="section-padding royal-gradient relative overflow-hidden">
      <div className="absolute inset-0 bg-black/40" />
      <div className="absolute top-0 right-0 w-96 h-96 bg-warm-gold/10 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-royal-blue-light/30 rounded-full blur-3xl" />
      <div className="absolute top-1/4 left-1/3 w-2 h-2 bg-warm-gold/40 rounded-full" />
      <div className="absolute bottom-1/3 right-1/4 w-1.5 h-1.5 bg-white/20 rounded-full" />
      {/* Subtle grid */}
      <div
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage: `linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)`,
          backgroundSize: "60px 60px",
        }}
      />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <div className="w-24 h-24 bg-black/30 backdrop-blur-sm border border-white/10 rounded-2xl flex items-center justify-center mx-auto mb-8">
            <Image
              src="/images/logo.svg"
              alt="Yours Wisely"
              width={64}
              height={64}
              className="object-contain w-16 h-16"
            />
          </div>

          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white leading-tight">
            Let's Help Your Child Reach Their{" "}
            <span className="text-gradient-gold">True Potential</span>
          </h2>

          <p className="mt-6 text-lg text-white/70 max-w-2xl mx-auto leading-relaxed">
            Book a free academic assessment today and experience personalized learning
            with Yours Wisely. No commitment, no pressure — just a genuine conversation
            about your child's academic future.
          </p>

          <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={onBookDemo}
              className="px-10 py-4 bg-warm-gold text-black font-bold rounded-full hover:bg-warm-gold-light transition-all duration-200 shadow-lg shadow-warm-gold/30 hover:shadow-warm-gold/50 text-center animate-pulse-gold text-lg"
            >
              Book Free Demo
            </button>
            <a
              href="tel:+918920837804"
              className="px-10 py-4 border-2 border-white/20 text-white font-semibold rounded-full hover:bg-white/10 hover:border-white/40 transition-all duration-200 text-center"
            >
              Call Us Now
            </a>
          </div>

          <p className="mt-6 text-sm text-white/50">
            Free assessment · No hidden fees · Cancel anytime
          </p>
        </motion.div>
      </div>
    </section>
  );
}
