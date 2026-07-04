"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Calculator, Atom, FlaskConical, Microscope, BookOpen, Globe, Landmark, TrendingUp, Briefcase } from "lucide-react";

const categories = [
  {
    title: "Classes 6-8",
    subtitle: "Building Strong Foundations",
    subjects: [
      { icon: Calculator, name: "Mathematics" },
      { icon: Atom, name: "Science" },
      { icon: BookOpen, name: "English" },
      { icon: Globe, name: "Social Science" },
    ],
  },
  {
    title: "Classes 9-10",
    subtitle: "Board Exam Preparation",
    subjects: [
      { icon: Calculator, name: "Mathematics" },
      { icon: Atom, name: "Science" },
      { icon: BookOpen, name: "English" },
      { icon: Globe, name: "Social Science" },
    ],
  },
  {
    title: "Classes 11-12 Science",
    subtitle: "Science Stream Mastery",
    subjects: [
      { icon: Calculator, name: "Mathematics" },
      { icon: FlaskConical, name: "Physics" },
      { icon: Atom, name: "Chemistry" },
      { icon: Microscope, name: "Biology" },
      { icon: BookOpen, name: "English" },
    ],
  },
  {
    title: "Classes 11-12 Commerce",
    subtitle: "Commerce Stream Excellence",
    subjects: [
      { icon: Landmark, name: "Accountancy" },
      { icon: TrendingUp, name: "Economics" },
      { icon: Briefcase, name: "Business Studies" },
      { icon: BookOpen, name: "English" },
    ],
  },
];

export default function Subjects() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="subjects" className="section-padding bg-black relative overflow-hidden">
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-royal-blue/10 rounded-full blur-[120px]" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1.5 bg-royal-blue/20 border border-royal-blue/30 text-warm-gold text-sm font-semibold rounded-full mb-4">
            Subjects We Cover
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white">
            Comprehensive Coverage for{" "}
            <span className="text-gradient-blue">Classes 6-12</span>
          </h2>
          <p className="mt-4 text-lg text-white/60 max-w-2xl mx-auto">
            Expert tutoring across all major subjects, tailored to your child's curriculum and pace.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6 lg:gap-8">
          {categories.map((category, catIndex) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: catIndex * 0.15, duration: 0.5 }}
              className="bg-dark-card rounded-2xl border border-white/6 overflow-hidden card-hover hover:border-warm-gold/20"
            >
              <div className="royal-gradient px-6 py-5 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-warm-gold/10 rounded-full blur-2xl" />
                <h3 className="text-xl font-bold text-white relative">{category.title}</h3>
                <p className="text-white/70 text-sm mt-1 relative">{category.subtitle}</p>
              </div>
              <div className="p-6">
                <div className="grid grid-cols-2 gap-3">
                  {category.subjects.map((subject) => (
                    <div
                      key={subject.name}
                      className="flex items-center gap-3 p-3 bg-black/40 rounded-xl border border-white/5 hover:border-royal-blue/40 hover:bg-royal-blue/10 transition-colors"
                    >
                      <div className="w-8 h-8 bg-royal-blue/20 rounded-lg flex items-center justify-center shrink-0">
                        <subject.icon size={16} className="text-warm-gold" />
                      </div>
                      <span className="text-sm font-medium text-white/90">{subject.name}</span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
