"use client";
import Callout from "@/components/Callout";
import { motion } from "framer-motion";

export default function DocsPage() {
  return (
    <>
      <div className="inline-block mb-4 px-3 py-1 bg-lime-400/10 border border-lime-400/20 rounded-full">
        <span className="text-xs font-bold text-lime-500 tracking-widest uppercase">
          Docs
        </span>
      </div>
      <h1 className="text-white mb-4">Introduction</h1>
      <p className="text-xl text-gray-500 dark:text-gray-400 leading-relaxed">
        BlindSpot is a privacy-first screen masking tool designed for the modern
        streamer and developer.
      </p>

      <div className="my-10 relative group">
        {/* The "Visual Architecture" Card */}
        <div className="aspect-video rounded-3xl bg-gray-50 dark:bg-white/2 border border-gray-200 dark:border-white/10 overflow-hidden flex flex-col">
          {/* Decorative Window Header */}
          <div className="px-5 py-3 border-b border-gray-200 dark:border-white/10 flex items-center justify-between bg-white dark:bg-white/5">
            <div className="flex gap-1.5">
              <div className="w-2.5 h-2.5 rounded-full bg-red-400/20" />
              <div className="w-2.5 h-2.5 rounded-full bg-amber-400/20" />
              <div className="w-2.5 h-2.5 rounded-full bg-lime-400/20" />
            </div>
            <span className="text-[10px] font-mono text-gray-400 uppercase tracking-widest">
              Protocol Visualization
            </span>
          </div>

          {/* Content Area: Visualizing the Stack */}
          <div className="flex-1 relative p-8 flex items-center justify-center gap-4">
            {/* 1. The App Layer (Background) */}
            <div className="absolute inset-10 opacity-20 grayscale select-none pointer-events-none">
              <div className="w-full h-full border border-dashed border-gray-400 dark:border-white/20 rounded-xl flex items-center justify-center italic text-white text-sm">
                Your Sensitive Application (IDE, Bank, OBS)
              </div>
            </div>

            {/* 2. The BlindSpot Mask (The Hero) */}
            <motion.div
              animate={{
                y: [0, -10, 0],
                rotateX: [10, 15, 10],
                rotateY: [-10, -5, -10],
              }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
              className="relative z-10 w-64 h-40 bg-white dark:bg-zinc-900 border-2 border-lime-400 shadow-2xl shadow-lime-400/20 rounded-2xl p-4 flex flex-col justify-center items-center text-center backdrop-blur-xl"
              style={{ perspective: "1000px" }}
            >
              <div className="w-12 h-12 bg-lime-400/20 rounded-full flex items-center justify-center mb-3">
                <div className="w-6 h-6 bg-lime-400 rounded-full animate-pulse" />
              </div>
              <h4 className="text-sm font-black mb-1">PRIVACY LAYER</h4>
              <p className="text-[10px] text-gray-500 font-mono">
                Status: Masking Active
              </p>

              {/* Decorative corner accents */}
              <div className="absolute top-2 left-2 w-2 h-2 border-t-2 border-l-2 border-lime-400" />
              <div className="absolute bottom-2 right-2 w-2 h-2 border-b-2 border-r-2 border-lime-400" />
            </motion.div>

            {/* 3. The Result (Foreground) */}
            <div className="absolute bottom-6 right-10 flex items-center gap-2 px-3 py-1.5 bg-black text-white text-[10px] font-bold rounded-lg border border-white/10 shadow-2xl">
              <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-ping" />
              SAFE OUTPUT FOR VIEWER
            </div>
          </div>
        </div>

        {/* Caption */}
        <p className="mt-4 text-center text-xs text-gray-400 italic font-medium">
          Conceptual diagram: How BlindSpot intercepts the buffer to inject
          privacy masks.
        </p>
      </div>
      <h2 className="text-white">The Philosophy</h2>
      <p className="text-gray-500 dark:text-gray-400 leading-relaxed">
        In a world of constant live-streaming and rapid screen-sharing,
        accidental leaks are inevitable. BlindSpot was built on three pillars:
      </p>
      <ul>
        <li className="mb-4 mt-4 text-amber-50">
          <strong>Privacy is Absolute:</strong> No data leaves your machine.
        </li>
        <li className="mb-4 mt-4 text-amber-50">
          <strong>Performance is Crucial:</strong> Privacy should not lag your
          game.
        </li>
        <li className="mb-4 mt-4 text-amber-50">
          <strong>Simplicity is Power:</strong> Setup should take seconds, not
          minutes.
        </li>
      </ul>

      <Callout type="tip" title="Pro Tip">
        You can toggle the global visibility of all masks using the system tray
        icon at any time.
      </Callout>
    </>
  );
}
