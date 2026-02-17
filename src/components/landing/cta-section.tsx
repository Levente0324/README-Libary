"use client";

import { motion, useMotionValue, useSpring } from "framer-motion";
import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";
import { useRef } from "react";

export function CtaSection() {
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 300, damping: 20 });
  const springY = useSpring(y, { stiffness: 300, damping: 20 });

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    x.set((e.clientX - centerX) * 0.08);
    y.set((e.clientY - centerY) * 0.08);
  };
  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <section className="w-full relative overflow-hidden">
      <div className="py-32 relative">
        {/* Multiple ambient orbs for aurora feel */}
        <div className="ambient-orb w-[500px] h-[400px] bg-[#22d3ee]/[0.04] top-[10%] left-[20%]" />
        <div className="ambient-orb w-[400px] h-[350px] bg-[#a78bfa]/[0.035] bottom-[10%] right-[25%]" />
        <div className="ambient-orb w-[300px] h-[300px] bg-[#34d399]/[0.02] top-[40%] right-[10%]" />

        <div className="max-w-3xl mx-auto px-6 text-center relative z-10">
          {/* Floating sparkle */}
          <motion.div
            animate={{ y: [0, -8, 0], rotate: [0, 10, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="mb-6 inline-block"
          >
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#22d3ee]/15 to-[#a78bfa]/15 flex items-center justify-center border border-white/5">
              <Sparkles className="w-5 h-5 text-[#22d3ee]" />
            </div>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="text-4xl md:text-6xl font-bold text-white mb-6 tracking-tight"
            style={{ fontFamily: "var(--font-display), sans-serif" }}
          >
            Make Your README <br />
            <span className="gradient-text">Stand Out</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-lg text-white/40 max-w-lg mx-auto mb-12 leading-relaxed"
          >
            Join thousands of developers who have transformed their GitHub
            profiles with beautiful, customizable widgets. Free and open source.
          </motion.p>

          <motion.div
            ref={ref}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="inline-block"
          >
            <motion.div style={{ x: springX, y: springY }}>
              <Link href="/library">
                <motion.button
                  whileHover={{ scale: 1.04 }}
                  whileTap={{ scale: 0.97 }}
                  className="px-10 py-4 rounded-2xl bg-gradient-to-r from-[#22d3ee] to-[#22d3ee]/80 text-[#050508] font-semibold text-base shadow-xl shadow-[#22d3ee]/15 hover:shadow-[#22d3ee]/30 transition-shadow flex items-center gap-2.5"
                >
                  Start Building
                  <ArrowRight className="w-4 h-4" />
                </motion.button>
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
