"use client";

import { motion } from "framer-motion";
import Callout from "@/components/Callout";
import { Layers, Eye, EyeOff } from "lucide-react";

export default function MaskingPage() {
  return (
    <div className="max-w-3xl">
      {/* Header Section */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-12"
      >
        <h1 className="text-4xl text-white md:text-5xl font-black tracking-tighter mb-4">
          How Masking Works
        </h1>
        <p className="text-xl text-gray-500 dark:text-gray-400 leading-relaxed">
          Understanding the hardware-accelerated layer system that keeps your
          data invisible.
        </p>
      </motion.div>

      {/* Concept Card */}
      <section className="mb-16 p-8 rounded-4xl bg-gray-50 dark:bg-white/2 border border-gray-100 dark:border-white/5">
        <div className="flex items-center gap-3 mb-6">
          <div className="p-2 bg-lime-400 rounded-lg">
            <Layers className="w-5 h-5 text-black" />
          </div>
          <h2 className="text-2xl text-slate-50 font-bold tracking-tight m-0">
            The Overlay Layer
          </h2>
        </div>
        <p className="text-gray-600 dark:text-gray-400 leading-relaxed mb-0">
          Unlike browser extensions that modify a webpage&apos;s DOM, BlindSpot
          operates at the{" "}
          <strong className="text-black dark:text-white">
            OS Window Level
          </strong>
          . It creates a transparent, non-interactive canvas that sits between
          your desktop and the screen capture software like OBS, Zoom, or
          Discord.
        </p>
      </section>

      <h2 className="text-2xl text-amber-500 font-bold tracking-tight mb-8 flex items-center gap-2">
        Blur vs. Blackout
      </h2>

      {/* Comparison Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 my-8">
        {/* Blackout Card */}
        <div className="group p-6 border border-gray-100 dark:border-white/5 rounded-3xl bg-white dark:bg-[#0A0A0A] hover:border-lime-400/30 transition-all">
          <div className="aspect-video mb-6 rounded-xl bg-gray-200 dark:bg-zinc-800 overflow-hidden relative flex items-center justify-center">
            {/* Visual Example */}
            <span className="text-[10px] text-white font-mono opacity-20 uppercase tracking-widest">
              Preview
            </span>
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-24 h-8 bg-black rounded shadow-2xl flex items-center justify-center">
                <EyeOff className="w-4 h-4 text-white/40" />
              </div>
            </div>
          </div>
          <h4 className="font-black text-lg mb-2 text-amber-50 flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-black  dark:bg-white" />
            Blackout
          </h4>
          <p className="text-sm text-gray-500 dark:text-gray-400 leading-relaxed">
            Completely replaces pixels with solid color.{" "}
            <span className="text-lime-500 font-bold">100% secure</span>, zero
            CPU cost. Recommended for passwords and keys.
          </p>
        </div>

        {/* Blur Card */}
        <div className="group p-6 border border-gray-100 dark:border-white/5 rounded-3xl bg-white dark:bg-[#0A0A0A] hover:border-lime-400/30 transition-all">
          <div className="aspect-video mb-6 rounded-xl bg-gray-200 dark:bg-zinc-800 overflow-hidden relative flex items-center justify-center">
            {/* Visual Example */}
            <span className="text-[10px] font-mono opacity-20 uppercase tracking-widest">
              Preview
            </span>
            <div className="absolute inset-0 flex items-center justify-center backdrop-blur-md">
              <div className="w-24 h-8 border border-white/20 rounded bg-white/10 flex items-center justify-center">
                <Eye className="w-4 h-4 text-white/60" />
              </div>
            </div>
          </div>
          <h4 className="font-black text-amber-50 text-lg mb-2 flex items-center gap-2">
            <div className="w-2 h-2  rounded-full bg-lime-400" />
            Gaussian Blur
          </h4>
          <p className="text-sm text-gray-500 dark:text-gray-400 leading-relaxed">
            Obfuscates text while keeping the aesthetic of the window. Great for
            <span className="italic text-gray-400"> hiding balances</span> while
            maintaining the UI feel.
          </p>
        </div>
      </div>

      <div className="my-12">
        <Callout type="warning" title="Security Advisory">
          Blur effects can sometimes be &quot;undone&quot; or guessed using AI
          reconstruction algorithms. For highly sensitive data like private
          keys, always use{" "}
          <strong className="text-black dark:text-white underline decoration-lime-400">
            Blackout mode
          </strong>
          .
        </Callout>
      </div>

      <section className="p-8 border-t border-gray-100 dark:border-white/5 mt-16">
        <h3 className="font-bold mb-4 text-white">Why not just use a blurred image?</h3>
        <p className="text-gray-500 text-sm leading-relaxed">
          Static images don&apos;t move. BlindSpot&apos;s masks are{" "}
          <strong>dynamic</strong>. Through the Tauri API, we hook into window
          movement events to ensure your masks stay locked to the application,
          even if you move or resize it.
        </p>
      </section>
    </div>
  );
}
