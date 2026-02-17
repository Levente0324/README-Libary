"use client";

import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import Link from "next/link";
import { BarChart3, Flame, Code2, Trophy, Zap, Palette } from "lucide-react";
import { useRef } from "react";

const widgets = [
  {
    title: "GitHub Stats",
    description:
      "Commits, PRs, issues, and stars — beautifully visualized with multiple themes.",
    icon: BarChart3,
    color: "#22d3ee",
    span: "md:col-span-2 md:row-span-2",
    large: true,
  },
  {
    title: "Streak Stats",
    description: "Showcase your contribution streak with fire-themed counters.",
    icon: Flame,
    color: "#f59e0b",
    span: "md:col-span-1",
    large: false,
  },
  {
    title: "Top Languages",
    description: "Display your most-used programming languages by repo.",
    icon: Code2,
    color: "#a78bfa",
    span: "md:col-span-1",
    large: false,
  },
  {
    title: "Trophies",
    description:
      "Earn and display achievement trophies from your GitHub activity.",
    icon: Trophy,
    color: "#34d399",
    span: "md:col-span-1",
    large: false,
  },
  {
    title: "Activity Graph",
    description: "A yearly contribution heatmap for your profile.",
    icon: Zap,
    color: "#22d3ee",
    span: "md:col-span-1",
    large: false,
  },
  {
    title: "Typing SVG",
    description: "An animated typing effect with your custom message.",
    icon: Palette,
    color: "#f59e0b",
    span: "md:col-span-1",
    large: false,
  },
];

function TiltCard({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [4, -4]), {
    stiffness: 200,
    damping: 25,
  });
  const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [-4, 4]), {
    stiffness: 200,
    damping: 25,
  });

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    x.set((e.clientX - rect.left) / rect.width - 0.5);
    y.set((e.clientY - rect.top) / rect.height - 0.5);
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
      style={{ rotateX, rotateY, transformPerspective: 800 }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function ShowcaseSection() {
  return (
    <section className="w-full relative">
      <div className="py-28">
        {/* Ambient orb */}
        <div className="ambient-orb w-[400px] h-[400px] bg-[#a78bfa]/[0.025] top-[20%] right-[5%]" />

        <div className="max-w-6xl mx-auto px-6 relative z-10">
          {/* Header */}
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 mb-16">
            <div>
              <motion.p
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className="text-sm font-medium text-[#22d3ee] mb-3 tracking-wide uppercase"
              >
                The Collection
              </motion.p>
              <motion.h2
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.05 }}
                className="text-4xl md:text-5xl font-bold text-white tracking-tight"
                style={{ fontFamily: "var(--font-display), sans-serif" }}
              >
                Every Widget You Need
              </motion.h2>
            </div>
            <Link
              href="/library"
              className="text-sm font-medium text-white/50 hover:text-[#22d3ee] transition-colors group flex items-center gap-1"
            >
              View all widgets
              <motion.span
                className="inline-block"
                initial={{ x: 0 }}
                whileHover={{ x: 4 }}
              >
                →
              </motion.span>
            </Link>
          </div>

          {/* Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {widgets.map((widget, i) => (
              <motion.div
                key={widget.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.5,
                  delay: i * 0.06,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className={`${widget.span}`}
              >
                <TiltCard className="h-full">
                  <div
                    className={`premium-card h-full p-6 ${
                      widget.large ? "md:p-10" : ""
                    } flex flex-col`}
                  >
                    <div className="shimmer-line" />

                    {/* Icon */}
                    <div
                      className="w-11 h-11 rounded-xl flex items-center justify-center mb-5 relative"
                      style={{ background: `${widget.color}10` }}
                    >
                      <widget.icon
                        className="w-5 h-5 relative z-10"
                        style={{ color: widget.color }}
                      />
                      {/* Glow ring */}
                      <div
                        className="absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity"
                        style={{
                          boxShadow: `0 0 20px ${widget.color}20`,
                        }}
                      />
                    </div>

                    <h3
                      className={`font-semibold text-white mb-2 ${
                        widget.large ? "text-2xl" : "text-base"
                      }`}
                    >
                      {widget.title}
                    </h3>
                    <p
                      className={`text-white/35 leading-relaxed ${
                        widget.large ? "text-base max-w-sm" : "text-sm"
                      }`}
                    >
                      {widget.description}
                    </p>

                    {/* Mini stat bars for large card */}
                    {widget.large && (
                      <div className="mt-auto pt-10">
                        <div className="flex items-end gap-1.5 h-20">
                          {[35, 55, 40, 70, 60, 85, 50, 65, 45, 80, 55, 75].map(
                            (h, j) => (
                              <motion.div
                                key={j}
                                initial={{ height: 0 }}
                                whileInView={{ height: `${h}%` }}
                                viewport={{ once: true }}
                                transition={{
                                  duration: 0.6,
                                  delay: 0.3 + j * 0.04,
                                  ease: [0.22, 1, 0.36, 1],
                                }}
                                className="flex-1 rounded-sm"
                                style={{
                                  background: `linear-gradient(180deg, ${widget.color}30, ${widget.color}10)`,
                                }}
                              />
                            ),
                          )}
                        </div>
                      </div>
                    )}
                  </div>
                </TiltCard>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
