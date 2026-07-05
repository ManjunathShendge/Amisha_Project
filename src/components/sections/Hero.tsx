"use client";

import { motion } from "framer-motion";
import { Shield, UserCheck, FileText, MessageSquare, ArrowRight } from "lucide-react";
import { SVG3D } from "3dsvg";

const trustIndicators = [
  { icon: Shield, label: "Verified Tutors" },
  { icon: UserCheck, label: "Personalized Plans" },
  { icon: FileText, label: "Weekly Reports" },
  { icon: MessageSquare, label: "Parent Updates" },
];

const mySvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 2048 2048" width="2048" height="2048" role="img" aria-labelledby="title desc">
  <title id="title">Yours Wisely official brand logo</title>
  <desc id="desc">Royal blue square with warm gold geometric YW monogram and graduation cap.</desc>
  <rect width="2048" height="2048" fill="#1E00B8"/>
  <g fill="#FFE05E">
    <path d="M1024 166 1568 313 1272 405 1272 648c-43-91-136-142-248-142-112 0-202 51-245 135V438L509 389 1024 166Z"/>
    <circle cx="490" cy="383" r="23"/>
    <path d="M489 405c-9 34-2 69 20 111 27 52 20 106-21 163-18 26-39 49-57 67 41-25 79-63 97-111 20-55 11-102-13-150-18-36-28-62-26-80Z"/>
    <path d="M489 601c-15 44-42 82-83 124 31-16 57-37 79-64-8 35-23 66-47 99 44-37 72-78 88-125l-37-34Z"/>
    <path d="M200 689h581l98 172H300L200 689Z"/>
    <path d="M1283 689h580l-99 172h-381l-113 196-98-172 111-196Z"/>
    <path d="M781 689h1l540 937-100 173L681 861h198L781 689Z"/>
    <path d="M384 1007h199l359 620-100 172-458-792Z"/>
    <path d="M1480 1007h200l-267 462-100-173 167-289Z"/>
  </g>
</svg>`;

export default function Hero({ onBookDemo }: { onBookDemo: () => void }) {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center overflow-hidden bg-black"
    >
      {/* Background effects */}
      <div className="absolute inset-0">
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-royal-blue/20 rounded-full blur-[120px]" />
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-royal-blue/10 rounded-full blur-[120px]" />
        <div className="absolute top-1/3 left-1/3 w-[300px] h-[300px] bg-warm-gold/5 rounded-full blur-[100px]" />
        {/* Subtle grid */}
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: `linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)`,
            backgroundSize: "60px 60px",
          }}
        />
      </div>

      {/* Floating dots */}
      <div className="absolute top-32 left-[10%] w-1 h-1 bg-warm-gold/40 rounded-full" />
      <div className="absolute top-1/4 right-[15%] w-1.5 h-1.5 bg-royal-blue/60 rounded-full" />
      <div className="absolute bottom-1/3 left-[20%] w-2 h-2 bg-warm-gold/30 rounded-full" />
      <div className="absolute top-1/2 right-[8%] w-1 h-1 bg-white/20 rounded-full" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-16 md:pt-36 md:pb-24 relative z-10 w-full">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-royal-blue/20 border border-royal-blue/30 rounded-full mb-6">
              <span className="w-2 h-2 bg-warm-gold rounded-full animate-pulse" />
              <span className="text-sm font-medium text-warm-gold">
                India's Student Success Platform
              </span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold text-white leading-[1.05] tracking-tight">
              Every Student Deserves{" "}
              <span className="text-gradient-gold">to Learn Wisely.</span>
            </h1>

            <p className="mt-6 text-lg text-white/60 leading-relaxed max-w-xl">
              Personalized home tuition, expert mentors, and measurable academic growth.
            </p>

            <div className="mt-8 flex flex-col sm:flex-row gap-4">
              <button
                onClick={onBookDemo}
                className="group px-8 py-4 bg-warm-gold text-black font-bold rounded-full hover:bg-warm-gold-light transition-all duration-200 shadow-lg shadow-warm-gold/20 hover:shadow-warm-gold/40 text-center flex items-center justify-center gap-2 animate-pulse-gold"
              >
                Book FREE Demo Class
                <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
              </button>
              <a
                href="#process"
                className="px-8 py-4 border border-white/20 text-white font-semibold rounded-full hover:border-warm-gold/50 hover:bg-white/5 transition-all duration-200 text-center"
              >
                How It Works
              </a>
            </div>

            <div className="mt-10 grid grid-cols-2 sm:grid-cols-4 gap-3">
              {trustIndicators.map((item, index) => (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 + index * 0.1 }}
                  className="flex items-center gap-2.5 px-3 py-2 rounded-xl bg-white/3 border border-white/5"
                >
                  <div className="w-8 h-8 bg-royal-blue/30 rounded-lg flex items-center justify-center shrink-0">
                    <item.icon size={15} className="text-warm-gold" />
                  </div>
                  <span className="text-xs font-medium text-white/80">
                    {item.label}
                  </span>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.2, ease: "easeOut" }}
            className="relative hidden lg:block"
          >
            <div className="relative">
              {/* Glow behind */}
              <div className="absolute -inset-8 bg-linear-to-br from-royal-blue/30 via-warm-gold/10 to-royal-blue/20 rounded-3xl blur-2xl" />

              <div className="relative bg-dark-card rounded-3xl border border-white/10 p-8 shadow-2xl">
                <div className="flex items-center justify-center mb-8">
                  <div className="relative w-52 h-52 rounded-2xl overflow-hidden flex items-center justify-center bg-transparent">
                    <SVG3D
                      svg={mySvg}
                      smoothness={0.6}
                      color="#eab308"
                      material="chrome"
                      metalness={0}
                      roughness={0.03}
                      opacity={0.7}
                      animate="float"
                      animateSpeed={1.1}
                      zoom={5}
                      cursorOrbit
                      orbitStrength={0.5}
                      resetOnIdle
                      resetDelay={1}
                    />
                  </div>
                </div>

                <div className="space-y-3">
                  <div className="flex items-center gap-3 p-3.5 bg-black/40 rounded-xl border border-white/5">
                    <div className="w-10 h-10 bg-royal-blue rounded-lg flex items-center justify-center shrink-0">
                      <span className="text-white font-bold text-xs">YW</span>
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-white">
                        Academic Assessment
                      </p>
                      <p className="text-xs text-white/50">
                        Scheduled tomorrow, 4:00 PM
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 p-3.5 bg-black/40 rounded-xl border border-white/5">
                    <div className="w-10 h-10 bg-warm-gold/20 rounded-lg flex items-center justify-center shrink-0">
                      <span className="text-warm-gold font-bold text-xs">A+</span>
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-white">
                        Weekly Progress Report
                      </p>
                      <p className="text-xs text-white/50">
                        Mathematics: 15% improvement
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 p-3.5 bg-black/40 rounded-xl border border-white/5">
                    <div className="w-10 h-10 bg-green-500/20 rounded-lg flex items-center justify-center shrink-0">
                      <span className="text-green-400 font-bold text-xs">85%</span>
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-white">
                        Concept Mastery
                      </p>
                      <p className="text-xs text-white/50">
                        12 of 14 topics completed
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
