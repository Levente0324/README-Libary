"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Sparkles, Github, Heart } from "lucide-react";

export function Footer() {
  return (
    <footer className="w-full border-t border-white/[0.04] py-14 px-6 relative">
      {/* Subtle top gradient line */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-48 h-[1px] bg-gradient-to-r from-transparent via-[#22d3ee]/20 to-transparent" />

      <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2.5 group">
          <motion.div
            whileHover={{ scale: 1.1, rotate: 5 }}
            transition={{ type: "spring", stiffness: 400 }}
            className="w-7 h-7 rounded-lg bg-gradient-to-br from-[#22d3ee] to-[#a78bfa] flex items-center justify-center shadow-lg shadow-[#22d3ee]/10"
          >
            <Sparkles className="w-3.5 h-3.5 text-white" />
          </motion.div>
          <span
            className="text-white/50 text-sm font-semibold tracking-tight group-hover:text-white/70 transition-colors"
            style={{ fontFamily: "var(--font-display), sans-serif" }}
          >
            ReadMe Widgets
          </span>
        </Link>

        {/* Links */}
        <div className="flex gap-8 text-sm">
          {[
            { label: "Library", href: "/library" },
            { label: "Support", href: "/support" },
          ].map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-white/25 hover:text-white/60 transition-colors"
            >
              {link.label}
            </Link>
          ))}
          <a
            href="https://github.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-white/25 hover:text-white/60 transition-colors flex items-center gap-1.5"
          >
            <Github className="w-3.5 h-3.5" />
            GitHub
          </a>
        </div>

        {/* Right */}
        <p className="text-white/15 text-xs flex items-center gap-1.5">
          Made with{" "}
          <motion.span
            animate={{ scale: [1, 1.2, 1] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          >
            <Heart className="w-3 h-3 text-[#22d3ee]/40" />
          </motion.span>{" "}
          for developers
        </p>
      </div>
    </footer>
  );
}
