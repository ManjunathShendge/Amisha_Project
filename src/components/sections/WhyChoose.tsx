"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import {
  ClipboardList,
  ShieldCheck,
  Bell,
  User,
  CalendarDays,
  Lightbulb,
  ClipboardCheck,
  GraduationCap,
  Zap,
} from "lucide-react";

const features = [
  { icon: ClipboardList, title: "Personalized Learning Plans", description: "Tailored study plans based on each student's strengths and weaknesses." },
  { icon: ShieldCheck, title: "Verified Tutors", description: "Every tutor is background-checked, interviewed, and expertly trained." },
  { icon: Bell, title: "Weekly Parent Updates", description: "Detailed progress reports sent to parents every week without fail." },
  { icon: User, title: "One-to-One Attention", description: "Dedicated focus on your child with zero group distractions." },
  { icon: CalendarDays, title: "Flexible Scheduling", description: "Classes scheduled around your family's routine and preferences." },
  { icon: Lightbulb, title: "Concept-Based Learning", description: "We teach understanding, not memorization. Strong foundations last." },
  { icon: ClipboardCheck, title: "Regular Assessments", description: "Continuous testing and feedback to track real, measurable improvement." },
  { icon: GraduationCap, title: "Academic Mentorship", description: "Long-term guidance beyond textbooks for holistic student growth." },
  { icon: Zap, title: "Continuous Motivation", description: "We keep students engaged, confident, and excited about learning." },
];

export default function WhyChoose() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="why-us" className="section-padding bg-black relative overflow-hidden">
      <div className="absolute top-1/2 left-0 w-[500px] h-[500px] bg-royal-blue/10 rounded-full blur-[120px] -translate-y-1/2" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1.5 bg-warm-gold/10 border border-warm-gold/20 text-warm-gold text-sm font-semibold rounded-full mb-4">
            Why Parents Choose Us
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white">
            Everything Your Child Needs to{" "}
            <span className="text-gradient-gold">Succeed</span>
          </h2>
          <p className="mt-4 text-lg text-white/60 max-w-2xl mx-auto">
            We've thought through every detail so you don't have to worry about your child's education.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: index * 0.08, duration: 0.5 }}
              className="group bg-dark-card rounded-2xl p-6 border border-white/6 card-hover hover:border-warm-gold/20"
            >
              <div className="w-12 h-12 bg-royal-blue/20 border border-royal-blue/30 rounded-xl flex items-center justify-center mb-4 group-hover:bg-royal-blue group-hover:border-royal-blue transition-all duration-300">
                <feature.icon size={22} className="text-warm-gold group-hover:text-white transition-colors duration-300" />
              </div>
              <h3 className="text-lg font-bold text-white mb-2">{feature.title}</h3>
              <p className="text-sm text-white/60 leading-relaxed">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
