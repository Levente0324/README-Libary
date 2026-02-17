"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Copy, Code, Check } from "lucide-react";
import { useState } from "react";
import toast from "react-hot-toast";

interface CopyButtonsProps {
  markdown: string;
}

export function CopyButtons({ markdown }: CopyButtonsProps) {
  const [copied, setCopied] = useState<string | null>(null);

  const handleCopy = async (type: "markdown" | "html") => {
    const text = type === "html" ? `<div>\n${markdown}\n</div>` : markdown;

    await navigator.clipboard.writeText(text);
    setCopied(type);
    toast.success(
      `${type === "markdown" ? "Markdown" : "HTML"} copied to clipboard!`,
    );
    setTimeout(() => setCopied(null), 2000);
  };

  return (
    <div className="flex gap-3">
      <motion.div whileTap={{ scale: 0.95 }} className="flex-1">
        <Button
          onClick={() => handleCopy("markdown")}
          className="w-full bg-gradient-to-r from-app-primary to-purple-500 hover:from-purple-500 hover:to-app-primary text-white rounded-xl py-5 transition-all duration-300 shadow-lg shadow-app-primary/20"
        >
          {copied === "markdown" ? (
            <Check className="w-4 h-4 mr-2" />
          ) : (
            <Copy className="w-4 h-4 mr-2" />
          )}
          Copy Markdown
        </Button>
      </motion.div>

      <motion.div whileTap={{ scale: 0.95 }} className="flex-1">
        <Button
          onClick={() => handleCopy("html")}
          variant="outline"
          className="w-full border-white/10 text-white hover:bg-white/5 rounded-xl py-5 transition-all duration-300"
        >
          {copied === "html" ? (
            <Check className="w-4 h-4 mr-2" />
          ) : (
            <Code className="w-4 h-4 mr-2" />
          )}
          Copy HTML
        </Button>
      </motion.div>
    </div>
  );
}
