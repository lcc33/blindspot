"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Github, Menu, X, ArrowRight } from "lucide-react";
import Image from "next/image";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { name: "Features", href: "#features" },
    { name: "How it works", href: "#process" },
    { name: "FAQ", href: "#faq" },
    { name: "Docs", href: "/docs" },
  ];

  return (
    <>
      <nav className="sticky top-0 z-[60] backdrop-blur-md bg-white/70 dark:bg-black/70 border-b border-gray-200/50 dark:border-gray-800/50">
        <div className="container mx-auto px-6 py-4 flex items-center justify-between">
          {/* Logo */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex items-center gap-2.5 group cursor-pointer"
          >
            <div className="relative w-9 h-9 rounded-xl overflow-hidden bg-black dark:bg-white flex items-center justify-center group-hover:rotate-6 transition-transform">
              <Image
                src="/logo.png"
                alt="BlindSpot Logo"
                fill
                className="object-cover p-1"
              />
            </div>
            <span className="text-xl font-bold tracking-tight">BlindSpot</span>
          </motion.div>

          {/* Desktop Nav Items */}
          <div className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="px-4 py-2 text-sm font-medium text-gray-600 dark:text-gray-400 hover:text-lime-500 dark:hover:text-lime-400 transition-colors"
              >
                {link.name}
              </a>
            ))}

            <div className="w-[1px] h-4 bg-gray-200 dark:bg-gray-800 mx-4" />

            <div className="flex items-center gap-2">
              <a
                href="https://github.com/lcc33/blindspot-app"
                target="_blank"
                className="p-2 text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-full transition-all"
              >
                <Github className="w-5 h-5" />
              </a>

              <a
                href="#download"
                className="ml-2 px-5 py-2.5 bg-lime-400 hover:bg-lime-500 text-black text-sm font-bold rounded-full transition-all shadow-lg shadow-lime-400/20 active:scale-95"
              >
                Get Started
              </a>
            </div>
          </div>

          {/* Mobile Menu Toggle */}
          <div className="flex items-center gap-3 md:hidden">
            <button
              onClick={() => setIsOpen(true)}
              className="p-2 bg-gray-100 dark:bg-gray-900 rounded-xl"
            >
              <Menu className="w-6 h-6" />
            </button>
          </div>
        </div>
      </nav>

      {/* Modern Fullscreen Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, x: "100%" }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="fixed inset-0 z-[70] bg-white dark:bg-black p-6 flex flex-col md:hidden"
          >
            <div className="flex items-center justify-between mb-12">
              <span className="text-xl font-bold italic tracking-tighter">
                BLINDSPOT
              </span>
              <button
                onClick={() => setIsOpen(false)}
                className="p-3 bg-gray-100 dark:bg-gray-900 rounded-full text-black dark:text-white"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            <div className="flex flex-col gap-6">
              {navLinks.map((link, i) => (
                <motion.a
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className="text-4xl font-bold tracking-tight flex items-center justify-between group"
                >
                  {link.name}
                  <ArrowRight className="w-8 h-8 opacity-0 group-hover:opacity-100 -translate-x-4 group-hover:translate-x-0 transition-all text-lime-500" />
                </motion.a>
              ))}
            </div>

            <div className="mt-auto pt-10 border-t border-gray-100 dark:border-gray-900">
              <div className="flex items-center justify-between mb-8">
                <p className="text-gray-500 font-medium">Follow the project</p>
                <a
                  href="https://github.com/lcc33/blindspot-app"
                  className="p-3 bg-gray-100 dark:bg-gray-900 rounded-full"
                >
                  <Github className="w-6 h-6" />
                </a>
              </div>
              <a
                href="#download"
                onClick={() => setIsOpen(false)}
                className="w-full py-5 bg-lime-400 text-black text-center font-black text-xl rounded-2xl flex items-center justify-center gap-3 shadow-xl shadow-lime-400/20"
              >
                Download Now <ArrowRight className="w-6 h-6" />
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
