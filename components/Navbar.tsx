"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Github,
  Menu,
  X,
  ChevronDown,
  ChevronRight,
  Globe,
  HelpCircle,
  BookOpen,
  MessageSquare,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [activeAccordion, setActiveAccordion] = useState<string | null>(
    "Product",
  );

  return (
    <>
      <nav className="sticky top-0 z-[60] backdrop-blur-md bg-white/70 dark:bg-black/70 border-b border-gray-200/50 dark:border-gray-800/50">
        <div className="container mx-auto px-6 py-4 flex items-center justify-between">
          {/* Logo */}
          <Link
            href="/"
            className="flex items-center gap-2.5 group cursor-pointer"
          >
            <div className="relative w-9 h-9 rounded-xl overflow-hidden bg-black dark:bg-white flex items-center justify-center group-hover:rotate-6 transition-transform">
              <Image
                src="/logo.png"
                alt="Logo"
                fill
                className="object-cover p-1"
              />
            </div>
            <span className="text-xl font-bold tracking-tight">BlindSpot</span>
          </Link>

          {/* Desktop Nav Items */}
          <div className="hidden md:flex items-center gap-1">
            {["Features", "Download", "Docs"].map((link) => (
              <Link
                key={link}
                href={`/#${link.toLowerCase()}`}
                className="px-4 py-2 text-sm font-medium text-gray-600 dark:text-gray-400 hover:text-lime-500 transition-colors"
              >
                {link}
              </Link>
            ))}
            <div className="w-[1px] h-4 bg-gray-200 dark:bg-gray-800 mx-4" />
            <Link
              href="https://github.com/lcc33/blindspot-app"
              target="_blank"
              className="px-4 py-2 text-sm font-medium text-gray-600 dark:text-gray-400 hover:text-lime-500 transition-colors"
            >
              GitHub
            </Link>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setIsOpen(true)}
            className="md:hidden p-2 text-black dark:text-white"
          >
            <Menu className="w-6 h-6" />
          </button>
        </div>
      </nav>

      {/* Craft-Style Floating Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <>
            {/* Dark Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              className="fixed inset-0 z-[70] bg-black/20 backdrop-blur-sm md:hidden"
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: -20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: -20 }}
              className="fixed top-4 inset-x-4 z-[80] md:hidden overflow-hidden rounded-[2.5rem] bg-white/90 dark:bg-zinc-900/90 backdrop-blur-2xl border border-white/20 shadow-2xl shadow-black/10 flex flex-col p-4 max-h-[90vh]"
            >
              {/* Header */}
              <div className="flex items-center justify-between px-4 py-3 mb-2">
                <span className="font-black text-2xl tracking-tighter uppercase">
                  BlindSpot
                </span>
                <button onClick={() => setIsOpen(false)} className="p-1">
                  <X className="w-6 h-6" />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto space-y-2 px-1">
                {/* Product Accordion (The "Craft" Style) */}

                {/* Simple Link Buttons */}
                {["Features", "Download"].map((item) => (
                  <Link
                    key={item}
                    href={`/#${item.toLowerCase()}`}
                    className="flex items-center justify-between px-6 py-5 rounded-3xl bg-white dark:bg-zinc-800/50 text-lg font-bold shadow-sm border border-gray-100 dark:border-white/5"
                  >
                    {item}
                  </Link>
                ))}
                <Link
                  href="/docs"
                  target="_blank"
                  className="flex items-center justify-between px-6 py-5 rounded-3xl bg-white dark:bg-zinc-800/50 text-lg font-bold shadow-sm border border-gray-100 dark:border-white/5"
                >
                  <span>Docs</span>
                </Link>
              </div>

              {/* Actions */}
              <div className="mt-4 space-y-3 px-1 pb-2">
                <button
                  className="w-full py-5 bg-lime-400 text-white dark:text-black rounded-3xl font-black text-xl shadow-xl shadow-black/10"
                  onClick={() => (window.location.href = "#download")}
                >
                  Get BlindSpot Free
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
