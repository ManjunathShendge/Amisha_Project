"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import {
  CalendarCheck,
  ClipboardList,
  Users,
  FileText,
  BookOpen,
  TrendingUp,
  BarChart3,
  Trophy,
} from "lucide-react";

const steps = [
  { icon: CalendarCheck, title: "Book Demo", desc: "Schedule your free academic assessment" },
  { icon: ClipboardList, title: "Academic Assessment", desc: "Understand your child's current level" },
  { icon: Users, title: "Tutor Matching", desc: "We find the perfect tutor for your child" },
  { icon: FileText, title: "Personalized Study Plan", desc: "A custom roadmap for success" },
  { icon: BookOpen, title: "Regular Classes", desc: "Consistent one-to-one learning sessions" },
  { icon: TrendingUp, title: "Weekly Progress", desc: "Track improvement every single week" },
  { icon: BarChart3, title: "Monthly Review", desc: "Deep dive into academic growth" },
  { icon: Trophy, title: "Academic Growth", desc: "Watch your child reach their potential" },
];

export default function Process() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="process" className="section-padding bg-black relative overflow-hidden">
      <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-royal-blue/10 rounded-full blur-[100px]" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1.5 bg-royal-blue/20 border border-royal-blue/30 text-warm-gold text-sm font-semibold rounded-full mb-4">
            Our Process
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white">
            Your Child's Journey to{" "}
            <span className="text-gradient-gold">Excellence</span>
          </h2>
          <p className="mt-4 text-lg text-white/60 max-w-2xl mx-auto">
            A clear, structured path from the first call to lasting academic success.
          </p>
        </motion.div>

        <div className="relative">
          <div className="absolute left-6 md:left-1/2 top-0 bottom-0 w-0.5 bg-linear-to-b from-royal-blue via-warm-gold/50 to-royal-blue md:-translate-x-px" />

          <div className="space-y-8 md:space-y-12">
            {steps.map((step, index) => {
              const isLeft = index % 2 === 0;
              return (
                <motion.div
                  key={step.title}
                  initial={{ opacity: 0, x: isLeft ? -30 : 30 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ delay: index * 0.1, duration: 0.5 }}
                  className={`relative flex items-center gap-6 md:gap-0 ${
                    isLeft ? "md:flex-row" : "md:flex-row-reverse"
                  }`}
                >
                  <div className={`flex-1 md:px-12 ${isLeft ? "md:text-right" : "md:text-left"}`}>
                    <div
                      className={`bg-dark-card rounded-2xl p-5 border border-white/6 card-hover inline-block w-full md:w-auto md:max-w-sm ${
                        isLeft ? "md:ml-auto" : "md:mr-auto"
                      }`}
                    >
                      <div className={`flex items-center gap-3 mb-2 ${isLeft ? "md:flex-row-reverse" : ""}`}>
                        <div className="w-10 h-10 bg-royal-blue rounded-lg flex items-center justify-center shrink-0">
                          <step.icon size={18} className="text-warm-gold" />
                        </div>
                        <h3 className="text-lg font-bold text-white">{step.title}</h3>
                      </div>
                      <p className="text-sm text-white/60">{step.desc}</p>
                    </div>
                  </div>

                  <div className="absolute left-6 md:left-1/2 w-5 h-5 bg-warm-gold rounded-full border-4 border-black shadow-lg shadow-warm-gold/30 md:-translate-x-2.5 z-10" />
                  <div className="flex-1 hidden md:block" />
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
