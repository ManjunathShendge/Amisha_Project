"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { CalendarCheck, BookOpen, CheckCircle2, Star, TrendingUp, AlertCircle, MessageSquare } from "lucide-react";

const dashboardItems = [
  { icon: CalendarCheck, label: "Attendance", value: "95%", color: "text-green-400", bg: "bg-green-500/10 border border-green-500/20" },
  { icon: BookOpen, label: "Homework Status", value: "12/14 Done", color: "text-warm-gold", bg: "bg-warm-gold/10 border border-warm-gold/20" },
  { icon: CheckCircle2, label: "Topics Covered", value: "28 Topics", color: "text-blue-400", bg: "bg-royal-blue/20 border border-royal-blue/30" },
  { icon: Star, label: "Performance", value: "8.5/10", color: "text-warm-gold", bg: "bg-warm-gold/10 border border-warm-gold/20" },
  { icon: TrendingUp, label: "Strength Areas", value: "Algebra, Geometry", color: "text-green-400", bg: "bg-green-500/10 border border-green-500/20" },
  { icon: AlertCircle, label: "Areas to Improve", value: "Trigonometry", color: "text-orange-400", bg: "bg-orange-500/10 border border-orange-500/20" },
  { icon: MessageSquare, label: "Monthly Feedback", value: "View Report", color: "text-warm-gold", bg: "bg-warm-gold/10 border border-warm-gold/20" },
];

export default function DashboardPreview() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="section-padding bg-black relative overflow-hidden">
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-royal-blue/10 rounded-full blur-[120px]" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1.5 bg-warm-gold/10 border border-warm-gold/20 text-warm-gold text-sm font-semibold rounded-full mb-4">
            Parent Dashboard
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white">
            Complete Transparency,{" "}
            <span className="text-gradient-gold">Always</span>
          </h2>
          <p className="mt-4 text-lg text-white/60 max-w-2xl mx-auto">
            Our parent dashboard keeps you informed about every aspect of your child's learning journey.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="max-w-4xl mx-auto"
        >
          <div className="bg-dark-card rounded-3xl border border-white/6 shadow-2xl overflow-hidden">
            <div className="royal-gradient px-6 py-4 flex items-center justify-between relative overflow-hidden">
              <div className="absolute -right-10 -top-10 w-40 h-40 bg-warm-gold/10 rounded-full blur-2xl" />
              <div className="flex items-center gap-3 relative">
                <div className="w-10 h-10 bg-white/10 backdrop-blur rounded-xl flex items-center justify-center">
                  <span className="text-warm-gold font-bold text-sm">YW</span>
                </div>
                <div>
                  <h3 className="text-white font-semibold">Parent Dashboard</h3>
                  <p className="text-white/60 text-xs">Rahul Sharma · Class 10</p>
                </div>
              </div>
              <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 bg-warm-gold/20 backdrop-blur rounded-full border border-warm-gold/30 relative">
                <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
                <span className="text-white text-xs font-medium">Active</span>
              </div>
            </div>

            <div className="p-6 bg-black/20">
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                {dashboardItems.map((item, index) => (
                  <motion.div
                    key={item.label}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={isInView ? { opacity: 1, scale: 1 } : {}}
                    transition={{ delay: 0.3 + index * 0.06, duration: 0.4 }}
                    className="bg-dark-card rounded-xl p-4 border border-white/6 hover:border-warm-gold/20 transition-colors"
                  >
                    <div className={`w-9 h-9 ${item.bg} rounded-lg flex items-center justify-center mb-3`}>
                      <item.icon size={18} className={item.color} />
                    </div>
                    <p className="text-xs text-white/50 mb-1">{item.label}</p>
                    <p className="text-sm font-bold text-white">{item.value}</p>
                  </motion.div>
                ))}
              </div>

              <div className="mt-6 p-4 bg-dark-card rounded-xl border border-white/6">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium text-white">Overall Progress</span>
                  <span className="text-sm font-bold text-warm-gold">72%</span>
                </div>
                <div className="w-full h-2.5 bg-black/60 rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={isInView ? { width: "72%" } : {}}
                    transition={{ delay: 0.8, duration: 1, ease: "easeOut" }}
                    className="h-full bg-linear-to-r from-royal-blue-light via-warm-gold to-warm-gold rounded-full"
                  />
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
