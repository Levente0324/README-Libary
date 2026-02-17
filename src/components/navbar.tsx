"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { Menu, X, Sparkles } from "lucide-react";
import { useState } from "react";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/library", label: "Library" },
  { href: "/support", label: "Support" },
];

export function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <motion.nav
      initial={{ y: -30, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="fixed top-5 left-1/2 -translate-x-1/2 z-40 w-[92%] max-w-4xl"
    >
      <div className="glossy rounded-2xl px-5 py-2.5 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2.5 group">
          <motion.div
            whileHover={{ scale: 1.1, rotate: 5 }}
            transition={{ type: "spring", stiffness: 400 }}
            className="w-8 h-8 rounded-xl bg-gradient-to-br from-[#22d3ee] to-[#a78bfa] flex items-center justify-center shadow-lg shadow-[#22d3ee]/20"
          >
            <Sparkles className="w-4 h-4 text-white" />
          </motion.div>
          <span
            className="text-white text-sm font-bold tracking-tight"
            style={{ fontFamily: "var(--font-display), sans-serif" }}
          >
            ReadMe Widgets
          </span>
        </Link>

        {/* Desktop links */}
        <div className="hidden md:flex items-center gap-0.5">
          {navLinks.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link key={link.href} href={link.href}>
                <motion.span
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.97 }}
                  className={`px-4 py-2 rounded-xl text-sm font-medium transition-colors inline-block ${
                    isActive
                      ? "text-[#22d3ee] bg-[#22d3ee]/8"
                      : "text-white/50 hover:text-white hover:bg-white/5"
                  }`}
                >
                  {link.label}
                </motion.span>
              </Link>
            );
          })}
        </div>

        {/* CTA + Mobile */}
        <div className="flex items-center gap-3">
          <Link href="/library" className="hidden md:block">
            <motion.button
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
              className="px-5 py-2 rounded-xl bg-gradient-to-r from-[#22d3ee] to-[#22d3ee]/80 text-[#050508] text-sm font-semibold shadow-lg shadow-[#22d3ee]/20 hover:shadow-[#22d3ee]/30 transition-shadow"
            >
              Get Started
            </motion.button>
          </Link>

          {/* Mobile hamburger */}
          <div className="md:hidden">
            <Sheet open={open} onOpenChange={setOpen}>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon" className="text-white">
                  {open ? (
                    <X className="w-5 h-5" />
                  ) : (
                    <Menu className="w-5 h-5" />
                  )}
                </Button>
              </SheetTrigger>
              <SheetContent
                side="right"
                className="bg-[#0c0c12] border-white/5 w-72"
              >
                <div className="flex flex-col gap-1 mt-8">
                  {navLinks.map((link) => {
                    const isActive = pathname === link.href;
                    return (
                      <Link
                        key={link.href}
                        href={link.href}
                        onClick={() => setOpen(false)}
                        className={`px-4 py-3 rounded-xl text-sm font-medium transition-colors ${
                          isActive
                            ? "text-[#22d3ee] bg-white/5"
                            : "text-white/50 hover:text-white hover:bg-white/5"
                        }`}
                      >
                        {link.label}
                      </Link>
                    );
                  })}
                  <div className="mt-4 px-4">
                    <Link href="/library" onClick={() => setOpen(false)}>
                      <Button className="w-full bg-[#22d3ee] hover:bg-[#22d3ee]/90 text-[#050508] font-semibold rounded-xl">
                        Get Started
                      </Button>
                    </Link>
                  </div>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </motion.nav>
  );
}
