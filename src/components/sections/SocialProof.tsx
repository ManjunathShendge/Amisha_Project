"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useEffect, useState } from "react";
import { Users, BookOpen, Clock, Heart, Award } from "lucide-react";

const stats = [
  { icon: Users, label: "Students Helped", value: 500, suffix: "+" },
  { icon: BookOpen, label: "Subjects Offered", value: 10, suffix: "" },
  { icon: Clock, label: "Avg Response Time", value: 2, suffix: " Hours" },
  { icon: Heart, label: "Parent Satisfaction", value: 98, suffix: "%" },
  { icon: Award, label: "Verified Tutors", value: 50, suffix: "+" },
];

function AnimatedNumber({ value, suffix }: { value: number; suffix: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  useEffect(() => {
    if (!isInView) return;
    let start = 0;
    const duration = 2000;
    const increment = value / (duration / 16);
    const timer = setInterval(() => {
      start += increment;
      if (start >= value) {
        setCount(value);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 16);
    return () => clearInterval(timer);
  }, [isInView, value]);

  return (
    <span ref={ref}>
      {count}
      {suffix}
    </span>
  );
}

export default function SocialProof() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="py-16 md:py-20 bg-black border-y border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-2xl md:text-3xl font-bold text-white">
            Trusted by Parents Across India
          </h2>
          <p className="mt-3 text-white/50 max-w-2xl mx-auto">
            We are building India's most reliable student success platform, one student at a time.
          </p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-5 gap-6 md:gap-8">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              className="text-center"
            >
              <div className="w-12 h-12 bg-royal-blue/20 border border-royal-blue/30 rounded-xl flex items-center justify-center mx-auto mb-3">
                <stat.icon size={22} className="text-warm-gold" />
              </div>
              <div className="text-3xl md:text-4xl font-bold text-white">
                <AnimatedNumber value={stat.value} suffix={stat.suffix} />
              </div>
              <p className="mt-1 text-sm text-white/60 font-medium">
                {stat.label}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
