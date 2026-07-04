"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { X, Check } from "lucide-react";

const comparisons = [
  { feature: "Teaching Style", traditional: "One-size-fits-all", ours: "Personalized to each student" },
  { feature: "Parent Communication", traditional: "Rare or none", ours: "Weekly detailed updates" },
  { feature: "Progress Tracking", traditional: "Subjective feedback", ours: "Data-driven assessments" },
  { feature: "Personalized Plans", traditional: "Generic syllabus", ours: "Custom study roadmap" },
  { feature: "Assessments", traditional: "Infrequent tests", ours: "Regular & structured" },
  { feature: "Tutor Quality", traditional: "Unverified", ours: "Background-checked & trained" },
  { feature: "Academic Mentorship", traditional: "Not available", ours: "Continuous guidance" },
  { feature: "Student Confidence", traditional: "Often overlooked", ours: "Core focus area" },
];

export default function Comparison() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="section-padding bg-black relative">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[400px] bg-royal-blue/10 rounded-full blur-[120px]" />
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1.5 bg-warm-gold/10 border border-warm-gold/20 text-warm-gold text-sm font-semibold rounded-full mb-4">
            Why We Are Different
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white">
            Traditional Tuition vs{" "}
            <span className="text-gradient-gold">Yours Wisely</span>
          </h2>
          <p className="mt-4 text-lg text-white/60 max-w-2xl mx-auto">
            See the difference a premium, structured approach makes.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="bg-dark-card rounded-2xl border border-white/6 overflow-hidden shadow-xl"
        >
          <div className="grid grid-cols-3 gap-4 p-4 md:p-6 royal-gradient">
            <div className="text-sm md:text-base font-semibold text-white">Feature</div>
            <div className="text-sm md:text-base font-semibold text-center text-white/70">Traditional Tuition</div>
            <div className="text-sm md:text-base font-semibold text-center text-warm-gold flex items-center justify-center gap-2">
              <span>Yours Wisely</span>
            </div>
          </div>

          {comparisons.map((row, index) => (
            <motion.div
              key={row.feature}
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : {}}
              transition={{ delay: 0.3 + index * 0.05 }}
              className={`grid grid-cols-3 gap-4 p-4 md:p-5 items-center ${
                index % 2 === 0 ? "bg-black/40" : "bg-dark-card"
              }`}
            >
              <div className="text-sm font-medium text-white">{row.feature}</div>
              <div className="text-sm text-white/50 text-center flex items-center justify-center gap-2">
                <X size={14} className="text-red-400 shrink-0" />
                <span className="hidden sm:inline">{row.traditional}</span>
              </div>
              <div className="text-sm text-white text-center flex items-center justify-center gap-2 font-medium">
                <Check size={14} className="text-warm-gold shrink-0" />
                <span className="hidden sm:inline">{row.ours}</span>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
