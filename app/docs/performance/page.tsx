"use client";

import { motion } from "framer-motion";
import CodeBlock from "@/components/CodeBlock";
import Callout from "@/components/Callout";
import { Cpu, Zap, Activity, Shield} from "lucide-react";

export default function PerformancePage() {
  return (
    <div className="max-w-3xl">
      {/* Header with animated badge */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-12"
      >
        <div className="flex items-center gap-2 mb-4">
          <div className="px-2 py-0.5 rounded-md bg-orange-500/10 border border-orange-500/20 text-orange-500 text-[10px] font-bold uppercase tracking-widest">
            Engineered with Rust
          </div>
        </div>
        <h1 className="text-4xl md:text-5xl font-black tracking-tighter mb-4">
          Performance
        </h1>
        <p className="text-xl text-gray-500 dark:text-gray-400 leading-relaxed">
          Privacy should not cost you frames. We built BlindSpot to be the
          fastest masking tool in the world.
        </p>
      </motion.div>

      {/* Performance Stats Bento */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-16">
        {[
          {
            label: "Avg. CPU Usage",
            value: "< 1%",
            icon: Cpu,
            color: "text-lime-500",
          },
          {
            label: "Frame Latency",
            value: "0.2ms",
            icon: Zap,
            color: "text-amber-500",
          },
          {
            label: "Memory RAM",
            value: "~40MB",
            icon: Activity,
            color: "text-blue-500",
          },
        ].map((stat, i) => (
          <div
            key={i}
            className="p-6 rounded-2xl bg-gray-50 dark:bg-white/2 border border-gray-100 dark:border-white/5"
          >
            <stat.icon className={`w-5 h-5 ${stat.color} mb-4`} />
            <div className="text-2xl text-white font-black tracking-tight">
              {stat.value}
            </div>
            <div className="text-xs text-gray-400 font-medium uppercase tracking-wider">
              {stat.label}
            </div>
          </div>
        ))}
      </div>

      {/* Section: Rust */}
      <section className="mb-16">
        <h2 className="text-2xl text-white font-bold tracking-tight mb-4 flex items-center gap-2">
          <Shield className="w-6 h-6 text-orange-500" />
          Rust Memory Safety
        </h2>
        <div className="prose prose-gray dark:prose-invert">
          <p className="text-amber-50">
            BlindSpot&apos;s core logic is written in <strong>Rust</strong>. Unlike
            Electron-based apps that bundle a full Chromium instance, BlindSpot
            leverages the system&apos;s native WebView and a lightweight Rust backend
            via <strong>Tauri</strong>.
          </p>
          <p className="text-2xl mt-4 text-white">
            This ensures that memory used for processing screen overlays is
            managed via strict ownership rules, preventing{" "}
            <strong>memory leaks</strong> and &quot;zombie processes&quot; that typically
            plague background applications.
          </p>
        </div>
      </section>

      {/* Section: Rendering */}
      <section className="mb-16">
        <h2 className="text-2xl font-bold text-lime-500 tracking-tight mb-4">
          Low CPU Footprint
        </h2>
        <p className="text-gray-600 dark:text-gray-400 leading-relaxed mb-6">
          Our overlays are GPU-accelerated. Instead of redrawing the mask every
          frame using the CPU, we use native system APIs to create a
          hardware-composed layer.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
          <div className="p-4 rounded-xl border border-gray-100 dark:border-white/5 bg-white dark:bg-black/20">
            <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">
              Windows
            </span>
            <p className="text-sm text-white font-semibold mt-1">
              DirectComposition & D3D11
            </p>
          </div>
          <div className="p-4 rounded-xl border border-gray-100 dark:border-white/5 bg-white dark:bg-black/20">
            <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">
              macOS
            </span>
            <p className="text-sm text-white font-semibold mt-1">
              Metal & Core Animation Layers
            </p>
          </div>
        </div>

        <CodeBlock
          language="rust"
          filename="src-tauri/src/main.rs"
          code={`// High-performance overlay configuration
fn spawn_mask(window: tauri::Window) {
  // Tells the OS to ignore all mouse events for this layer
  window.set_ignore_cursor_events(true).unwrap();
  
  // Forces the layer to stay above all other app windows
  window.set_always_on_top(true).unwrap();
  
  // Disables heavy shadow rendering for better FPS
  window.set_decorations(false).unwrap();
}`}
        />
      </section>

      <Callout type="tip" title="Streaming Tip">
        Because BlindSpot uses hardware composition, it is compatible with{" "}
        <strong>Game Mode</strong>
        and won&apos;t trigger anti-cheat software in most modern titles.
      </Callout>
    </div>
  );
}
