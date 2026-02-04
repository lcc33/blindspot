"use client";

import { motion } from "framer-motion";
import { ArrowLeft, ShieldAlert, EyeOff } from "lucide-react";
import Link from "next/link";
import { useState, useEffect } from "react";

export default function NotFound() {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <div className="min-h-screen bg-[#050505] text-white flex flex-col items-center justify-center p-6 overflow-hidden relative">
      {/* Dynamic Masking Spotlight Effect */}
      <div
        className="pointer-events-none fixed inset-0 z-10 transition-opacity duration-500"
        style={{
          background: `radial-gradient(600px circle at ${mousePos.x}px ${mousePos.y}px, rgba(163, 250, 53, 0.05), transparent 40%)`,
        }}
      />

      {/* Background Glitch Text */}
      <div className="absolute inset-0 flex items-center justify-center opacity-[0.02] pointer-events-none select-none">
        <h1 className="text-[30vw] font-black italic">HIDDEN</h1>
      </div>

      <div className="relative z-20 text-center max-w-2xl">
        <motion.div
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ type: "spring", damping: 12 }}
          className="mb-8 relative inline-block"
        >
          <div className="w-24 h-24 bg-lime-400/10 border border-lime-400/20 rounded-3xl flex items-center justify-center mx-auto">
            <EyeOff className="w-12 h-12 text-lime-400" />
          </div>
          {/* Decorative "Error" Tag */}
          <motion.div
            animate={{ opacity: [1, 0, 1] }}
            transition={{ duration: 0.2, repeat: Infinity, repeatDelay: 3 }}
            className="absolute -top-2 -right-6 px-2 py-1 bg-red-500 text-[10px] font-bold rounded uppercase tracking-tighter"
          >
            404 Error
          </motion.div>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-5xl md:text-7xl font-black tracking-tighter mb-6"
        >
          This area is <br />
          <span className="text-lime-400">redacted.</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="text-gray-500 text-lg md:text-xl mb-12 leading-relaxed max-w-md mx-auto"
        >
          The page you are looking for has been masked or moved to a secure
          location. Do not worry, your secrets are still safe with us.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <Link
            href="/"
            className="group flex items-center gap-2 px-8 py-4 bg-white text-black font-black rounded-2xl hover:bg-lime-400 transition-all active:scale-95"
          >
            <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
            Back to Safety
          </Link>

          <Link
            href="https://github.com/lcc33/blindspot-app/issues"
            target="_blank"
            className="flex items-center gap-2 px-8 py-4 bg-white/5 border border-white/10 text-white font-bold rounded-2xl hover:bg-white/10 transition-all"
          >
            <ShieldAlert className="w-5 h-5" />
            Report Breach
          </Link>
        </motion.div>
      </div>

      {/* Bottom Status Bar */}
      <div className="absolute bottom-10 left-0 w-full px-10 flex flex-col md:flex-row justify-between items-center gap-4 text-[10px] font-mono text-gray-600 uppercase tracking-[0.3em]">
        <div className="flex items-center gap-4">
          <span className="flex h-2 w-2 rounded-full bg-lime-500 animate-pulse" />
          Connection Secure
        </div>
        <div>BlindSpot Protocol v2.0.4</div>
        <div className="hidden md:block">Unauthorized Access Prohibited</div>
      </div>
    </div>
  );
}
