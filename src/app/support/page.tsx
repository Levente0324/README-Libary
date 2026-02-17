"use client";

import { motion } from "framer-motion";
import {
  Coffee,
  Github,
  Mail,
  Lightbulb,
  Heart,
  ExternalLink,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useState } from "react";
import toast from "react-hot-toast";

const supportCards = [
  {
    icon: Coffee,
    title: "Buy Me a Coffee",
    description:
      "Support the development of ReadMe Widgets with a small donation.",
    color: "#f59e0b",
    buttonText: "Buy a Coffee ☕",
    link: "https://buymeacoffee.com",
  },
  {
    icon: Github,
    title: "Star on GitHub",
    description:
      "Give us a star on GitHub to help other developers find this project.",
    color: "#22d3ee",
    buttonText: "Star Repository",
    link: "https://github.com",
  },
  {
    icon: Mail,
    title: "Contact Us",
    description:
      "Have questions, feedback, or partnership ideas? Reach out anytime.",
    color: "#34d399",
    buttonText: "Send Email",
    link: "mailto:hello@readme.build",
  },
];

export default function SupportPage() {
  const [suggestion, setSuggestion] = useState("");

  const handleSubmitSuggestion = () => {
    if (!suggestion.trim()) return;
    toast.success("Thanks for your suggestion! We'll review it soon.");
    setSuggestion("");
  };

  return (
    <div className="min-h-screen pt-28 pb-16 relative">
      {/* Ambient orbs */}
      <div className="ambient-orb w-[500px] h-[500px] bg-[#22d3ee]/[0.025] top-[5%] right-[10%]" />
      <div className="ambient-orb w-[400px] h-[400px] bg-[#a78bfa]/[0.02] bottom-[10%] left-[10%]" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="text-center mb-16"
        >
          <motion.div
            animate={{ y: [0, -6, 0], rotate: [0, 5, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-gradient-to-br from-[#22d3ee]/10 to-[#a78bfa]/10 border border-white/5 mb-6"
          >
            <Heart className="w-6 h-6 text-[#22d3ee]" />
          </motion.div>
          <h1
            className="text-3xl sm:text-5xl font-bold mb-3 tracking-tight"
            style={{ fontFamily: "var(--font-display), sans-serif" }}
          >
            Support <span className="gradient-text">ReadMe Widgets</span>
          </h1>
          <p className="text-app-muted text-lg max-w-md mx-auto">
            Help us keep building amazing tools for the developer community
          </p>
        </motion.div>

        {/* Support cards */}
        <div className="grid md:grid-cols-3 gap-5 mb-16">
          {supportCards.map((card, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.5,
                delay: i * 0.1,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              <div className="premium-card p-6 text-center group h-full">
                <div className="shimmer-line" />

                {/* Gradient bleed */}
                <div
                  className="absolute top-0 left-0 right-0 h-24 rounded-t-2xl pointer-events-none opacity-50"
                  style={{
                    background: `radial-gradient(ellipse at top, ${card.color}08, transparent)`,
                  }}
                />

                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center mx-auto mb-5 relative"
                  style={{ background: `${card.color}10` }}
                >
                  <card.icon
                    className="w-5 h-5"
                    style={{ color: card.color }}
                  />
                </div>
                <h3 className="text-base font-semibold text-white mb-2">
                  {card.title}
                </h3>
                <p className="text-sm text-white/35 mb-5">{card.description}</p>
                <a href={card.link} target="_blank" rel="noopener noreferrer">
                  <Button
                    variant="outline"
                    className="w-full border-white/8 text-white/60 hover:text-white hover:bg-white/5 rounded-xl transition-colors"
                  >
                    {card.buttonText}
                    <ExternalLink className="w-3.5 h-3.5 ml-2" />
                  </Button>
                </a>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Suggest Widget */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="premium-card p-8">
            <div className="shimmer-line" />

            <div className="flex items-center gap-3 mb-5">
              <div className="w-10 h-10 rounded-xl flex items-center justify-center bg-[#a78bfa]/10">
                <Lightbulb className="w-5 h-5 text-[#a78bfa]" />
              </div>
              <div>
                <h3 className="text-base font-semibold text-white">
                  Suggest a Widget
                </h3>
                <p className="text-sm text-white/35">
                  Have an idea? We&apos;d love to hear it!
                </p>
              </div>
            </div>
            <div className="flex gap-3">
              <Input
                value={suggestion}
                onChange={(e) => setSuggestion(e.target.value)}
                placeholder="Describe your widget idea..."
                className="bg-white/[0.03] border-white/6 text-white placeholder:text-white/25 rounded-xl flex-1 focus:border-[#22d3ee]/30 transition-colors"
                onKeyDown={(e) => e.key === "Enter" && handleSubmitSuggestion()}
              />
              <motion.div
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
              >
                <Button
                  onClick={handleSubmitSuggestion}
                  className="bg-gradient-to-r from-[#22d3ee] to-[#22d3ee]/80 hover:shadow-lg hover:shadow-[#22d3ee]/15 text-[#050508] font-semibold rounded-xl px-6 transition-shadow"
                >
                  Submit
                </Button>
              </motion.div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
