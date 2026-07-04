"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Star, Quote } from "lucide-react";

const testimonials = [
  {
    name: "Priya Mehta",
    studentClass: "Class 10",
    school: "Delhi Public School",
    rating: 5,
    review:
      "Yours Wisely transformed my daughter's approach to Mathematics. The personalized attention and weekly progress reports gave us complete confidence. Her grades improved from 65% to 88% in just three months.",
    initials: "PM",
    color: "bg-royal-blue",
  },
  {
    name: "Rajesh Kumar",
    studentClass: "Class 8",
    school: "Kendriya Vidyalaya",
    rating: 5,
    review:
      "The tutor matching process was excellent. Our son connected immediately with his tutor, and the concept-based teaching approach made Science his favorite subject. The parent dashboard is incredibly detailed.",
    initials: "RK",
    color: "bg-warm-gold-dark",
  },
  {
    name: "Anita Sharma",
    studentClass: "Class 12 (Science)",
    school: "Modern School",
    rating: 5,
    review:
      "As a parent of a Class 12 student, I was worried about board exams. Yours Wisely provided structured preparation, regular mock tests, and constant mentorship. My son scored 94% in his boards.",
    initials: "AS",
    color: "bg-royal-blue-light",
  },
];

export default function Testimonials() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="testimonials" className="section-padding bg-black relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-royal-blue/5 rounded-full blur-[120px]" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1.5 bg-royal-blue/20 border border-royal-blue/30 text-warm-gold text-sm font-semibold rounded-full mb-4">
            Testimonials
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white">
            What Parents Are{" "}
            <span className="text-gradient-gold">Saying</span>
          </h2>
          <p className="mt-4 text-lg text-white/60 max-w-2xl mx-auto">
            Real stories from real parents who trusted us with their child's education.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
          {testimonials.map((t, index) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: index * 0.15, duration: 0.5 }}
              className="bg-dark-card rounded-2xl p-6 md:p-8 border border-white/6 card-hover hover:border-warm-gold/20 relative"
            >
              <Quote size={36} className="text-royal-blue/30 absolute top-6 right-6" />

              <div className="flex items-center gap-1 mb-4">
                {Array.from({ length: t.rating }).map((_, i) => (
                  <Star key={i} size={16} className="text-warm-gold fill-warm-gold" />
                ))}
              </div>

              <p className="text-white/70 text-sm leading-relaxed mb-6">"{t.review}"</p>

              <div className="flex items-center gap-3">
                <div className={`w-11 h-11 ${t.color} rounded-full flex items-center justify-center text-white font-bold text-sm shrink-0`}>
                  {t.initials}
                </div>
                <div>
                  <p className="text-sm font-bold text-white">{t.name}</p>
                  <p className="text-xs text-white/50">Parent of {t.studentClass} student, {t.school}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
