"use client";

import { motion, useMotionValue, useSpring } from "framer-motion";
import Link from "next/link";
import {
  ArrowRight,
  Sparkles,
  BarChart3,
  Trophy,
  Flame,
  Code2,
} from "lucide-react";
import { useRef } from "react";

// Widget cards positioned in 4 corners with REAL preview URLs
const floatingCards = [
  {
    title: "GitHub Stats",
    icon: BarChart3,
    color: "#22d3ee",
    position: "top-left",
    delay: 0,
    rotation: -6,
    // Using internal API to generate a real preview
    image:
      "/api/widgets/github-stats?username=anuraghazra&theme=transparent&hide_border=true&title_color=22d3ee&text_color=ededed&icon_color=22d3ee&text_bold=false",
  },
  {
    title: "Streak Stats",
    icon: Flame,
    color: "#f59e0b",
    position: "top-right",
    delay: 0.15,
    rotation: 6,
    image:
      "/api/widgets/streak?user=denvercoder1&theme=transparent&hide_border=true&dates=ededed&currStreakNum=22d3ee&sideNums=ededed&currStreakLabel=a78bfa&fire=f59e0b",
  },
  {
    title: "Top Languages",
    icon: Code2,
    color: "#a78bfa",
    position: "bottom-left",
    delay: 0.3,
    rotation: 6,
    image:
      "/api/widgets/top-langs?username=anuraghazra&theme=transparent&hide_border=true&title_color=a78bfa&text_color=ededed&icon_color=a78bfa&text_bold=false&layout=compact",
  },
  {
    title: "Trophies",
    icon: Trophy,
    color: "#34d399",
    position: "bottom-right",
    delay: 0.45,
    rotation: -6,
    image:
      "/api/widgets/trophies?username=ryo-ma&theme=transparent&no-bg=true&no-frame=true&margin-w=4",
  },
];

function MagneticButton({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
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
    x.set((e.clientX - centerX) * 0.15);
    y.set((e.clientY - centerY) * 0.15);
  };
  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ x: springX, y: springY }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

function CornerCard({
  card,
  index,
}: {
  card: (typeof floatingCards)[0];
  index: number;
}) {
  const positionClasses = {
    "top-left": "top-0 left-0 md:-top-16 md:-left-16 lg:-left-32",
    "top-right": "top-0 right-0 md:-top-16 md:-right-16 lg:-right-32",
    "bottom-left": "bottom-0 left-0 md:-bottom-8 md:-left-16 lg:-left-32",
    "bottom-right": "bottom-0 right-0 md:-bottom-8 md:-right-16 lg:-right-32",
  }[card.position];

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{
        duration: 0.8,
        delay: card.delay + 0.2,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={`absolute hidden md:block ${positionClasses}`}
    >
      <motion.div
        animate={{
          y: [0, -15, 0],
          rotate: [card.rotation, card.rotation * 0.5, card.rotation],
        }}
        transition={{
          duration: 6 + index,
          repeat: Infinity,
          ease: "easeInOut",
          delay: index * 1.5,
        }}
        whileHover={{ scale: 1.05, rotate: 0, zIndex: 50 }}
        className="premium-card w-auto max-w-[280px] p-4 cursor-default group"
      >
        <div className="shimmer-line" />

        {/* Real Widget Image */}
        <div className="relative rounded-lg overflow-hidden flex items-center justify-center min-h-[100px] bg-[#0c0c12]/50">
          <img
            src={card.image}
            alt={card.title}
            className="w-full h-auto object-contain opacity-90 group-hover:opacity-100 transition-opacity"
            loading="eager"
            width={300}
            height={150}
          />
        </div>

        <div className="flex items-center gap-2 mt-3 pl-1">
          <div
            className="w-1.5 h-1.5 rounded-full"
            style={{ background: card.color }}
          />
          <p className="text-[10px] uppercase tracking-wider font-semibold text-white/40">
            {card.title}
          </p>
        </div>
      </motion.div>
    </motion.div>
  );
}

export function HeroSection() {
  return (
    <section className="relative w-full min-h-[90vh] flex flex-col items-center justify-center overflow-hidden py-32 md:py-0">
      {/* Background Blobs for specific depth */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="blob-bg w-[500px] h-[500px] bg-cyan-500/10 top-0 left-[-100px] blur-[100px]" />
        <div className="blob-bg w-[500px] h-[500px] bg-violet-500/10 bottom-0 right-[-100px] blur-[100px]" />
      </div>

      <div className="absolute inset-0 z-0">
        <div className="ambient-orb w-[800px] h-[800px] bg-[#22d3ee]/[0.03] top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 blur-[120px]" />
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10 w-full">
        <div className="flex flex-col items-center text-center relative max-w-4xl mx-auto">
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-10"
          >
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-medium border border-white/8 text-white/60 bg-white/[0.03] backdrop-blur-sm shadow-lg shadow-black/20">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#22d3ee] opacity-50" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#22d3ee]" />
              </span>
              Beautiful GitHub profiles in seconds
            </span>
          </motion.div>

          {/* Headline with 4-corner orbiting cards */}
          <div className="relative mb-12 w-full">
            <motion.h1
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              className="text-5xl sm:text-7xl md:text-8xl lg:text-9xl font-bold text-white leading-[0.9] tracking-tighter"
              style={{ fontFamily: "var(--font-display), sans-serif" }}
            >
              Build Your <br className="hidden md:block" />
              Perfect <span className="gradient-text">README</span>
            </motion.h1>

            {/* Orbiting Cards Container - Absolute relative to headline area */}
            <div className="absolute inset-0 pointer-events-none md:pointer-events-auto">
              {floatingCards.map((card, i) => (
                <CornerCard key={card.title} card={card} index={i} />
              ))}
            </div>
          </div>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="text-lg md:text-xl text-white/40 max-w-xl mx-auto mb-14 leading-relaxed"
          >
            Browse a curated collection of dynamic widgets. Customize stats,
            streaks, trophies, and skills to match your style.
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="flex flex-col sm:flex-row items-center gap-5"
          >
            <MagneticButton>
              <Link href="/library">
                <motion.button
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  className="px-9 py-4 rounded-xl bg-gradient-to-r from-[#22d3ee] to-[#22d3ee]/80 text-[#050508] text-base font-semibold shadow-[0_0_40px_-10px_rgba(34,211,238,0.3)] hover:shadow-[0_0_60px_-15px_rgba(34,211,238,0.4)] transition-shadow flex items-center gap-2"
                >
                  Browse Widgets
                  <ArrowRight className="w-4 h-4" />
                </motion.button>
              </Link>
            </MagneticButton>
            <MagneticButton>
              <Link href="/library">
                <motion.button
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  className="px-9 py-4 rounded-xl text-white/60 bg-white/5 border border-white/5 hover:bg-white/10 hover:text-white transition-all text-base font-medium"
                >
                  View Library
                </motion.button>
              </Link>
            </MagneticButton>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
