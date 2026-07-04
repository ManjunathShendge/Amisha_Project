"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { ClipboardCheck, Map, BookOpen, PenTool, TrendingUp, BarChart3, Award, Star } from "lucide-react";

const journeySteps = [
  { icon: ClipboardCheck, title: "Assessment", desc: "Comprehensive academic evaluation" },
  { icon: Map, title: "Learning Plan", desc: "Custom roadmap for success" },
  { icon: BookOpen, title: "Regular Classes", desc: "Consistent 1-to-1 sessions" },
  { icon: PenTool, title: "Assignments", desc: "Practice & reinforcement" },
  { icon: TrendingUp, title: "Weekly Progress", desc: "Track improvement continuously" },
  { icon: BarChart3, title: "Monthly Review", desc: "Deep analysis of growth" },
  { icon: Award, title: "Improved Performance", desc: "Better grades & confidence" },
  { icon: Star, title: "Long-Term Success", desc: "Lifelong academic excellence" },
];

export default function StudentJourney() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="section-padding bg-black relative overflow-hidden">
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-royal-blue/10 rounded-full blur-[100px]" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1.5 bg-royal-blue/20 border border-royal-blue/30 text-warm-gold text-sm font-semibold rounded-full mb-4">
            Student Journey
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white">
            From Assessment to{" "}
            <span className="text-gradient-gold">Achievement</span>
          </h2>
          <p className="mt-4 text-lg text-white/60 max-w-2xl mx-auto">
            A structured roadmap that transforms potential into performance.
          </p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
          {journeySteps.map((step, index) => (
            <motion.div
              key={step.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: index * 0.08, duration: 0.5 }}
              className="relative"
            >
              <div className="bg-dark-card rounded-2xl p-5 md:p-6 border border-white/6 text-center card-hover hover:border-warm-gold/20 h-full">
                <div className="w-12 h-12 bg-royal-blue/20 border border-royal-blue/30 rounded-xl flex items-center justify-center mx-auto mb-3">
                  <step.icon size={22} className="text-warm-gold" />
                </div>
                <h3 className="text-sm md:text-base font-bold text-white mb-1">{step.title}</h3>
                <p className="text-xs md:text-sm text-white/50">{step.desc}</p>
              </div>
              {index < journeySteps.length - 1 && index % 4 !== 3 && (
                <div className="hidden md:block absolute top-1/2 -right-3 w-2 h-2 bg-warm-gold/40 rounded-full -translate-y-1/2 z-10" />
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
