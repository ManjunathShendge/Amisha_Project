"use client";

import { motion, useInView, AnimatePresence } from "framer-motion";
import { useRef, useState } from "react";
import { ChevronDown } from "lucide-react";

const faqs = [
  {
    question: "How are tutors selected?",
    answer:
      "Every tutor goes through a rigorous selection process including background verification, subject expertise assessment, teaching demonstration, and personality evaluation. We only accept tutors who demonstrate both academic excellence and the ability to connect with students.",
  },
  {
    question: "Can I change my tutor?",
    answer:
      "Absolutely. If you feel the tutor-student match is not ideal, simply reach out to us. We will arrange a new tutor within 48 hours at no additional cost. Your child's comfort and learning progress are our top priorities.",
  },
  {
    question: "How are demo classes conducted?",
    answer:
      "The free demo class is a 45-minute academic assessment where our tutor evaluates your child's current understanding, identifies weak areas, and demonstrates our teaching methodology. It is completely free with no obligation to continue.",
  },
  {
    question: "How are fees collected?",
    answer:
      "We offer flexible monthly payment options. Fees can be paid via UPI, bank transfer, or online payment. There are no hidden charges, and you receive a detailed invoice for every transaction.",
  },
  {
    question: "Which curriculum do you support?",
    answer:
      "We support CBSE, ICSE, and State Board curricula for Classes 6-12. Our tutors are trained in the specific requirements of each board and stay updated with syllabus changes.",
  },
  {
    question: "How does home tuition work?",
    answer:
      "Our tutor visits your home at scheduled times for one-to-one sessions. Each session is typically 1-2 hours, focused entirely on your child's needs. We also provide online backup options for days when in-person sessions are not possible.",
  },
];

export default function FAQ() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="section-padding bg-black relative overflow-hidden">
      <div className="absolute top-0 left-0 w-[400px] h-[400px] bg-royal-blue/10 rounded-full blur-[120px]" />
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1.5 bg-royal-blue/20 border border-royal-blue/30 text-warm-gold text-sm font-semibold rounded-full mb-4">
            FAQs
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white">
            Questions Parents{" "}
            <span className="text-gradient-gold">Often Ask</span>
          </h2>
          <p className="mt-4 text-lg text-white/60 max-w-2xl mx-auto">
            We believe in complete transparency. Here are answers to the most common questions.
          </p>
        </motion.div>

        <div className="space-y-3">
          {faqs.map((faq, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: index * 0.08, duration: 0.4 }}
              className="border border-white/6 rounded-xl overflow-hidden bg-dark-card hover:border-white/20 transition-colors"
            >
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full flex items-center justify-between p-5 text-left hover:bg-black/30 transition-colors"
              >
                <span className="text-sm md:text-base font-semibold text-white pr-4">
                  {faq.question}
                </span>
                <motion.div
                  animate={{ rotate: openIndex === index ? 180 : 0 }}
                  transition={{ duration: 0.2 }}
                  className="shrink-0"
                >
                  <ChevronDown size={20} className="text-warm-gold" />
                </motion.div>
              </button>
              <AnimatePresence>
                {openIndex === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="overflow-hidden"
                  >
                    <div className="px-5 pb-5 text-sm text-white/60 leading-relaxed">
                      {faq.answer}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
