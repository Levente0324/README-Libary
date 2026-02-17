"use client";

import { motion } from "framer-motion";
import { Search, Sliders, Copy, ChevronRight } from "lucide-react";

const steps = [
  {
    number: "01",
    icon: Search,
    title: "Browse",
    description:
      "Explore our curated library of widgets — stats cards, streak counters, skill badges, trophies, and more.",
    color: "#22d3ee",
    gradient: "from-[#22d3ee]/10 to-transparent",
  },
  {
    number: "02",
    icon: Sliders,
    title: "Customize",
    description:
      "Adjust themes, colors, layouts, and content using the visual editor. See instant previews of your changes.",
    color: "#a78bfa",
    gradient: "from-[#a78bfa]/10 to-transparent",
  },
  {
    number: "03",
    icon: Copy,
    title: "Copy & Paste",
    description:
      "Copy the generated markdown snippet and paste it into your GitHub profile README. You're done in seconds.",
    color: "#34d399",
    gradient: "from-[#34d399]/10 to-transparent",
  },
];

export function HowItWorks() {
  return (
    <section className="w-full py-28 relative">
      {/* Ambient orb */}
      <div className="ambient-orb w-[500px] h-[500px] bg-[#22d3ee]/[0.02] top-0 left-[30%]" />

      <div className="max-w-6xl mx-auto px-6 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-20"
        >
          <p className="text-sm font-medium text-[#a78bfa] mb-3 tracking-wide uppercase">
            How It Works
          </p>
          <h2
            className="text-4xl md:text-5xl font-bold text-white tracking-tight"
            style={{ fontFamily: "var(--font-display), sans-serif" }}
          >
            Three Simple Steps
          </h2>
        </motion.div>

        {/* Steps */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {steps.map((step, i) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.5,
                delay: i * 0.12,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="relative"
            >
              <div className="premium-card p-8 h-full group">
                <div className="shimmer-line" />

                {/* Top gradient bleed */}
                <div
                  className={`absolute top-0 left-0 right-0 h-32 bg-gradient-to-b ${step.gradient} rounded-t-2xl pointer-events-none`}
                />

                {/* Step number */}
                <motion.span
                  initial={{ opacity: 0, scale: 0.5 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.6,
                    delay: i * 0.12 + 0.2,
                    type: "spring",
                  }}
                  className="text-6xl font-bold mb-8 block relative"
                  style={{
                    color: `${step.color}10`,
                    fontFamily: "var(--font-display), sans-serif",
                  }}
                >
                  {step.number}
                </motion.span>

                {/* Icon */}
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center mb-5 relative"
                  style={{ background: `${step.color}12` }}
                >
                  <step.icon
                    className="w-5 h-5"
                    style={{ color: step.color }}
                  />
                </div>

                <h3 className="text-xl font-semibold text-white mb-3">
                  {step.title}
                </h3>
                <p className="text-white/35 leading-relaxed text-sm relative">
                  {step.description}
                </p>
              </div>

              {/* Connector arrow (not on last) */}
              {i < steps.length - 1 && (
                <div className="hidden md:flex absolute top-1/2 -right-3 z-20 items-center justify-center">
                  <motion.div
                    animate={{ x: [0, 4, 0] }}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                  >
                    <ChevronRight className="w-5 h-5 text-white/15" />
                  </motion.div>
                </div>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
