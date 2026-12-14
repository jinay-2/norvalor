"use client";

import { motion } from "framer-motion";
import { Check } from "lucide-react";
import { useSiteContent } from "@/components/SiteContentProvider";

export default function ProcessSection() {
  const { process } = useSiteContent();
  const STEPS = process.steps;

  return (
    <section
      id="process"
      className="relative min-h-screen lg:h-screen lg:max-h-[960px] flex flex-col justify-center py-14 sm:py-16 lg:py-6 bg-[#F5F7FA] dark:bg-[#06090e] border-b border-neutral-200 dark:border-white/[0.08] transition-colors duration-300 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10 relative z-10 w-full">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="mb-6 sm:mb-8 lg:mb-7"
        >
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-neutral-900 dark:text-white leading-tight">
            {process.title}
          </h2>

          <div className="flex items-center gap-2 mt-2.5 sm:mt-3 text-xs sm:text-sm md:text-base text-neutral-700 dark:text-zinc-300 font-normal">
            <span className="text-brand-500 font-mono text-base">↳</span>
            <span>{process.subtitle}</span>
          </div>
        </motion.div>

        {/* 5-Card Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-3.5 sm:gap-4">
          {STEPS.map((step, idx) => (
            <motion.div
              key={step.num}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-30px" }}
              transition={{ duration: 0.5, delay: idx * 0.08, ease: [0.16, 1, 0.3, 1] }}
              className={`group relative p-5 sm:p-6 rounded-2xl sm:rounded-3xl bg-white dark:bg-[#090e17] border border-neutral-200 dark:border-white/[0.08] hover:border-brand-500/40 transition-all duration-300 shadow-sm hover:shadow-md dark:shadow-none hover:-translate-y-1 flex flex-col justify-between min-h-[175px] sm:min-h-[195px] lg:min-h-[185px] overflow-hidden ${idx < 2 ? "lg:col-span-6" : "lg:col-span-4"}`}
            >
              <div>
                {/* Top Row: Phase Tag & Circular Checkmark Badge */}
                <div className="flex items-center justify-between mb-3 sm:mb-3.5">
                  <span className="font-mono text-[10px] sm:text-xs font-semibold tracking-widest text-neutral-500 dark:text-zinc-400 group-hover:text-brand-500 transition-colors uppercase">
                    {step.num} &middot; {step.label}
                  </span>

                  <div className="size-6 rounded-full border border-neutral-200 dark:border-white/10 group-hover:border-brand-500/40 bg-neutral-50 dark:bg-white/[0.03] group-hover:bg-brand-500/10 flex items-center justify-center text-neutral-500 dark:text-zinc-400 group-hover:text-brand-500 transition-all duration-300">
                    <Check className="size-3 stroke-[2.5]" />
                  </div>
                </div>

                {/* Title */}
                <h3 className="font-display text-lg sm:text-xl lg:text-[22px] font-bold text-neutral-900 dark:text-white tracking-tight leading-snug">
                  {step.title}
                </h3>

                {/* Description */}
                <p className="mt-1.5 sm:mt-2 text-sm sm:text-[15px] text-neutral-700 dark:text-zinc-300 font-normal leading-relaxed">
                  {step.desc}
                </p>
              </div>

              {/* Live Animated SVGs in Bottom Right */}
              <div className="mt-2.5 pt-1.5 flex justify-end items-end select-none">
                {step.graphicType === "lines" && (
                  <svg className="w-18 h-14 sm:w-20 sm:h-14 opacity-90 group-hover:opacity-100 transition-transform duration-300 group-hover:scale-110" viewBox="0 0 80 56" fill="none">
                    <circle cx="40" cy="28" r="23" stroke="currentColor" strokeOpacity="0.15" strokeWidth="1" className="text-neutral-400 dark:text-zinc-500" />
                    <circle cx="40" cy="28" r="15" stroke="currentColor" strokeOpacity="0.18" strokeWidth="1" strokeDasharray="2 3" className="text-neutral-400 dark:text-zinc-500" />
                    <line x1="17" y1="28" x2="63" y2="28" stroke="currentColor" strokeOpacity="0.12" strokeWidth="1" className="text-neutral-400 dark:text-zinc-500" />
                    <line x1="40" y1="5" x2="40" y2="51" stroke="currentColor" strokeOpacity="0.12" strokeWidth="1" className="text-neutral-400 dark:text-zinc-500" />
                    <g
                      className="animate-spin"
                      style={{ transformOrigin: "40px 28px", animationDuration: "3.5s" }}
                    >
                      <path d="M40 28 L40 5 A23 23 0 0 1 60 17 Z" fill="#FF9933" fillOpacity="0.22" />
                      <line x1="40" y1="28" x2="40" y2="5" stroke="#FF9933" strokeWidth="1.5" strokeLinecap="round" />
                    </g>
                    <circle cx="40" cy="28" r="2.5" fill="#FF9933" />
                    <motion.circle
                      cx="52"
                      cy="17"
                      r="2.5"
                      fill="#FF9933"
                      animate={{ opacity: [0.15, 1, 0.15], scale: [0.7, 1.4, 0.7] }}
                      transition={{ duration: 1.75, repeat: Infinity, ease: "easeInOut" }}
                      style={{ transformOrigin: "52px 17px" }}
                    />
                    <motion.circle
                      cx="29"
                      cy="37"
                      r="2"
                      fill="#FF9933"
                      animate={{ opacity: [0.15, 1, 0.15], scale: [0.7, 1.3, 0.7] }}
                      transition={{ duration: 1.75, repeat: Infinity, ease: "easeInOut", delay: 0.9 }}
                      style={{ transformOrigin: "29px 37px" }}
                    />
                  </svg>
                )}

                {step.graphicType === "dots" && (
                  <svg className="w-18 h-14 sm:w-20 sm:h-14 opacity-90 group-hover:opacity-100 transition-transform duration-300 group-hover:scale-110" viewBox="0 0 80 56" fill="none">
                    <g
                      className="animate-spin [transform-box:fill-box] origin-center"
                      style={{ animationDuration: "8s" }}
                    >
                      <circle cx="29" cy="31" r="10" stroke="#FF9933" strokeWidth="2.5" />
                      <circle cx="29" cy="31" r="13.5" stroke="#FF9933" strokeWidth="3" strokeDasharray="3.5 3.55" />
                      <circle cx="29" cy="31" r="3.5" fill="#FF9933" />
                    </g>
                    <g
                      className="animate-spin [transform-box:fill-box] origin-center"
                      style={{ animationDuration: "5.5s", animationDirection: "reverse" }}
                    >
                      <circle cx="51" cy="20" r="7" stroke="currentColor" strokeWidth="2" className="text-neutral-400 dark:text-zinc-400" />
                      <circle cx="51" cy="20" r="10" stroke="currentColor" strokeWidth="2.5" strokeDasharray="3 3.28" className="text-neutral-400 dark:text-zinc-400" />
                      <circle cx="51" cy="20" r="2.5" fill="currentColor" className="text-neutral-500 dark:text-zinc-300" />
                    </g>
                  </svg>
                )}

                {step.graphicType === "network" && (
                  <svg className="w-20 h-12 sm:w-24 sm:h-14 opacity-90 group-hover:opacity-100 transition-transform duration-300 group-hover:scale-110" viewBox="0 0 100 50" fill="none">
                    <path d="M12 38 L38 16 L64 32 L88 14" stroke="currentColor" strokeOpacity="0.2" strokeWidth="1.5" className="text-neutral-400 dark:text-zinc-500" />
                    <motion.path
                      d="M12 38 L38 16 L64 32 L88 14"
                      stroke="#FF9933"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeDasharray="24 90"
                      animate={{ strokeDashoffset: [114, 0] }}
                      transition={{ duration: 2.2, repeat: Infinity, ease: "linear" }}
                    />
                    <circle cx="12" cy="38" r="3.5" fill="#FF9933" />
                    <circle cx="38" cy="16" r="3.5" fill="#71717a" />
                    <circle cx="64" cy="32" r="3.5" fill="#71717a" />
                    <motion.circle
                      cx="88"
                      cy="14"
                      r="4"
                      fill="#FF9933"
                      animate={{ scale: [0.9, 1.4, 0.9] }}
                      transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
                      style={{ transformOrigin: "88px 14px" }}
                    />
                  </svg>
                )}

                {step.graphicType === "bars" && (
                  <svg className="w-20 h-12 sm:w-24 sm:h-14 opacity-90 group-hover:opacity-100 transition-transform duration-300 group-hover:scale-110" viewBox="0 0 96 52" fill="none">
                    <path d="M4 32 H20 L28 16 L38 40 L48 12 L58 34 L66 24 L74 32 H92" stroke="currentColor" strokeOpacity="0.18" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-neutral-400 dark:text-zinc-500" />
                    <motion.path
                      d="M4 32 H20 L28 16 L38 40 L48 12 L58 34 L66 24 L74 32 H92"
                      stroke="#FF9933"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeDasharray="40 120"
                      animate={{ strokeDashoffset: [160, 0] }}
                      transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                    />
                  </svg>
                )}

                {step.graphicType === "document" && (
                  <svg className="w-20 h-12 sm:w-24 sm:h-14 opacity-90 group-hover:opacity-100 transition-transform duration-300 group-hover:scale-110" viewBox="0 0 96 52" fill="none">
                    <path d="M8 42 Q 32 40, 48 26 T 88 10" stroke="currentColor" strokeOpacity="0.18" strokeWidth="2" strokeLinecap="round" className="text-neutral-400 dark:text-zinc-500" />
                    <motion.path
                      d="M8 42 Q 32 40, 48 26 T 88 10"
                      stroke="#FF9933"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      strokeDasharray="35 90"
                      animate={{ strokeDashoffset: [125, 0] }}
                      transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
                    />
                    <motion.circle
                      cx="88"
                      cy="10"
                      r="4"
                      fill="#FF9933"
                      animate={{ scale: [0.85, 1.45, 0.85], opacity: [0.7, 1, 0.7] }}
                      transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
                      style={{ transformOrigin: "88px 10px" }}
                    />
                  </svg>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
