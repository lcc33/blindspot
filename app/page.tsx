"use client";

import { useState, useEffect } from "react";
import {
  motion,
  useScroll,
  useTransform,
  AnimatePresence,
} from "framer-motion";
import { Plus } from "lucide-react";
import Navbar from "@/components/Navbar";
import DownloadSection from "@/components/Download";

import {
  Download,
  Github,
  Eye,
  EyeOff,
  Lock,
  Zap,
  Layers,
  Monitor,
  ChevronDown,
  ArrowRight,
} from "lucide-react";
import Image from "next/image";

// Glitch Text Component
const GlitchText = ({ text }: { text: string }) => {
  const [isGlitching, setIsGlitching] = useState(false);

  return (
    <span
      className="inline-block relative cursor-pointer glitch-container"
      onMouseEnter={() => setIsGlitching(true)}
      onMouseLeave={() => setIsGlitching(false)}
    >
      <span
        className={`glitch-text ${isGlitching ? "glitching" : ""}`}
        data-text={text}
      >
        {text}
      </span>
      <style jsx>{`
        .glitch-container {
          position: relative;
        }

        .glitch-text {
          position: relative;
          display: inline-block;
        }

        .glitch-text::before,
        .glitch-text::after {
          content: attr(data-text);
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          opacity: 0;
        }

        .glitch-text.glitching {
          animation: glitch-main 0.3s infinite;
        }

        .glitch-text.glitching::before {
          animation: glitch-1 0.3s infinite;
          color: #a3e635;
          opacity: 0.8;
          z-index: -1;
        }

        .glitch-text.glitching::after {
          animation: glitch-2 0.3s infinite;
          color: #22c55e;
          opacity: 0.8;
          z-index: -2;
        }

        @keyframes glitch-main {
          0% {
            transform: translate(0);
            opacity: 1;
          }
          20% {
            transform: translate(-2px, 2px);
            opacity: 0.8;
          }
          40% {
            transform: translate(-2px, -2px);
            opacity: 0.6;
          }
          60% {
            transform: translate(2px, 2px);
            opacity: 0.4;
          }
          80% {
            transform: translate(2px, -2px);
            opacity: 0.2;
          }
          100% {
            transform: translate(0);
            opacity: 0;
          }
        }

        @keyframes glitch-1 {
          0% {
            clip-path: inset(40% 0 61% 0);
            transform: translate(0);
          }
          20% {
            clip-path: inset(92% 0 1% 0);
            transform: translate(-5px, 5px);
          }
          40% {
            clip-path: inset(43% 0 1% 0);
            transform: translate(-5px, -5px);
          }
          60% {
            clip-path: inset(25% 0 58% 0);
            transform: translate(5px, 5px);
          }
          80% {
            clip-path: inset(54% 0 7% 0);
            transform: translate(5px, -5px);
          }
          100% {
            clip-path: inset(58% 0 43% 0);
            transform: translate(0);
          }
        }

        @keyframes glitch-2 {
          0% {
            clip-path: inset(25% 0 58% 0);
            transform: translate(0);
          }
          20% {
            clip-path: inset(54% 0 7% 0);
            transform: translate(5px, -5px);
          }
          40% {
            clip-path: inset(58% 0 43% 0);
            transform: translate(5px, 5px);
          }
          60% {
            clip-path: inset(40% 0 61% 0);
            transform: translate(-5px, -5px);
          }
          80% {
            clip-path: inset(92% 0 1% 0);
            transform: translate(-5px, 5px);
          }
          100% {
            clip-path: inset(43% 0 1% 0);
            transform: translate(0);
          }
        }
      `}</style>
    </span>
  );
};

export default function LandingPage() {
  const { scrollYProgress } = useScroll();
  const opacity = useTransform(scrollYProgress, [0, 0.2], [1, 0]);
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const faqs = [
    {
      q: "Does BlindSpot work with OBS, Zoom, and other apps?",
      a: "Yes! BlindSpot creates native overlay windows that sit on top of your content. Since these are physical windows, any screen capture software will see (or rather, see the mask over) your sensitive data.",
    },
    {
      q: "Is my data collected or sent anywhere?",
      a: "Never. BlindSpot is built on the 'Local-First' principle. There are no tracking scripts, no telemetry, and no cloud syncing. Your data never leaves your machine.",
    },
    {
      q: "Can I use BlindSpot for free?",
      a: "Absolutely! BlindSpot is open-source under the MIT license. You can use it, fork it, and contribute to it for free.",
    },
    {
      q: "Does it support multiple monitors?",
      a: "Yes, BlindSpot is display-aware. You can drag and drop masks across different monitors and save layouts specific to your multi-monitor setup.",
    },
  ];

  return (
    <div className="min-h-screen bg-white dark:bg-[#050505] text-black dark:text-white transition-colors duration-500 selection:bg-lime-400 selection:text-black">
      <Navbar />

      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden pt-20">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:32px_32px]" />
          <motion.div
            animate={{
              scale: [1, 1.1, 1],
              opacity: [0.3, 0.5, 0.3],
            }}
            transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-lime-400/20 rounded-full blur-[120px]"
          />
        </div>

        <div className="container mx-auto px-6 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center max-w-5xl mx-auto"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="inline-flex items-center gap-2 mb-8 px-4 py-1.5 rounded-full bg-lime-400/10 border border-lime-400/20 text-lime-600 dark:text-lime-400 text-sm font-bold tracking-wide"
            >
              NOT BACKED BY Y COMBINATOR
            </motion.div>

            <h1 className="text-5xl md:text-8xl font-black tracking-tighter mb-8 bg-gradient-to-b from-black to-gray-500 dark:from-white dark:to-gray-500 bg-clip-text text-transparent leading-[0.9]">
              <GlitchText text="Share" /> your screen, <br />
              <span className="text-gray-400/50">not your secrets.</span>
            </h1>

            <p className="text-lg md:text-xl text-gray-600 dark:text-gray-400 mb-12 max-w-2xl mx-auto leading-relaxed">
              The ultimate open-source privacy mask for streamers and pros. Hide
              sensitive data in real-time. 100% local, 0% latency.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <motion.a
                href="#download"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full sm:w-auto px-10 py-5 bg-lime-400 text-black font-black rounded-2xl shadow-xl shadow-lime-400/20 flex items-center justify-center gap-3 text-lg"
              >
                Get BlindSpot <ArrowRight className="w-5 h-5" />
              </motion.a>
              <motion.a
                href="https://github.com/lcc33/blindspot-app"
                target="_blank"
                className="w-full sm:w-auto px-10 py-5 bg-gray-100 dark:bg-white/5 border border-gray-200 dark:border-white/10 font-bold rounded-2xl flex items-center justify-center gap-3 text-lg hover:bg-gray-200 dark:hover:bg-white/10 transition-all"
              >
                <Github className="w-5 h-5" /> GitHub
              </motion.a>
            </div>
          </motion.div>
        </div>

        <motion.div
          style={{ opacity }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 hidden md:block"
        >
          <ChevronDown className="w-6 h-6 animate-bounce text-gray-400" />
        </motion.div>
      </section>

      {/* Trust Indicators */}
      <section className="py-16 border-y border-gray-100 dark:border-white/5 bg-gray-50/50 dark:bg-white/[0.01]">
        <div className="container mx-auto px-6">
          <p className="text-center text-xs font-bold uppercase tracking-[0.2em] text-gray-400 mb-10">
            Trusted by the community
          </p>
          <div className="flex flex-wrap items-center justify-center gap-8 md:gap-16 grayscale opacity-60">
            {["Streamers", "Developers", "Traders", "Designers"].map((item) => (
              <div
                key={item}
                className="flex items-center gap-2 font-bold text-lg"
              >
                <div className="w-1.5 h-1.5 rounded-full bg-lime-500" /> {item}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section id="features" className="py-32">
        <div className="container mx-auto px-6">
          <div className="text-center mb-20">
            <h2 className="text-4xl md:text-6xl font-bold tracking-tighter mb-6">
              Everything you need.
            </h2>
            <p className="text-gray-500 max-w-xl mx-auto text-lg">
              No bloat. No cloud accounts. Just tools to keep your data private.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 max-w-7xl mx-auto">
            {[
              {
                icon: Eye,
                title: "Instant Masking",
                desc: "Draw a box over any window. It's hidden immediately.",
              },
              {
                icon: Lock,
                title: "Private by Design",
                desc: "No data collection. No telemetry. Your screen is yours.",
              },
              {
                icon: Zap,
                title: "Native Speed",
                desc: "Built with Rust and Tauri for near-zero CPU usage.",
              },
              {
                icon: Layers,
                title: "Workflow Layouts",
                desc: "Save presets for different streaming scenes.",
              },
              {
                icon: Monitor,
                title: "Display Aware",
                desc: "Seamlessly spans across multiple 4K monitors.",
              },
              {
                icon: EyeOff,
                title: "Smart Blur",
                desc: "Choose between solid blackout or smooth gaussian blur.",
              },
            ].map((f, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="p-10 rounded-[2.5rem] border border-gray-100 dark:border-white/5 bg-white dark:bg-white/[0.02] hover:border-lime-400/50 dark:hover:border-lime-400/50 transition-all group"
              >
                <div className="w-14 h-14 rounded-2xl bg-gray-100 dark:bg-white/5 flex items-center justify-center mb-8 group-hover:bg-lime-400 group-hover:text-black transition-colors duration-500">
                  <f.icon className="w-7 h-7" />
                </div>
                <h3 className="text-2xl font-bold mb-4">{f.title}</h3>
                <p className="text-gray-500 dark:text-gray-400 leading-relaxed">
                  {f.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section
        id="process"
        className="py-32 bg-black text-white overflow-hidden relative"
      >
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-lime-400/10 blur-[150px] -z-10" />
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-20 items-center">
            <div>
              <h2 className="text-5xl md:text-7xl font-bold tracking-tighter mb-10">
                How it works.
              </h2>
              <div className="space-y-12">
                {[
                  {
                    s: "01",
                    t: "Launch",
                    d: "Open BlindSpot before you go live.",
                  },
                  { s: "02", t: "Draw", d: "Select areas you want to censor." },
                  {
                    s: "03",
                    t: "Relax",
                    d: "Share your screen with 100% confidence.",
                  },
                ].map((step) => (
                  <div key={step.s} className="flex gap-8">
                    <span className="text-lime-400 font-mono text-xl">
                      {step.s}
                    </span>
                    <div>
                      <h4 className="text-2xl font-bold mb-2">{step.t}</h4>
                      <p className="text-gray-400 text-lg">{step.d}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative aspect-video bg-white/5 border border-white/10 rounded-3xl overflow-hidden shadow-2xl">
              <div className="absolute inset-0 flex items-center justify-center text-gray-500">
                <Image
                  src="/preview.png"
                  alt="Demo of BlindSpot in action"
                  width={800}
                  height={450}
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <DownloadSection />
      {/* FAQ Section */}

      <section id="faq" className="py-32 bg-white dark:bg-[#050505]">
        <div className="container mx-auto px-6">
          <div className="flex flex-col lg:flex-row gap-16">
            <div className="lg:w-1/3">
              <div className="sticky top-32">
                <div className="inline-block mb-4 px-3 py-1 bg-lime-400/10 border border-lime-400/20 rounded-full">
                  <span className="text-xs font-bold text-lime-500 tracking-widest uppercase">
                    FAQ
                  </span>
                </div>
                <h2 className="text-4xl md:text-5xl font-black tracking-tighter mb-6 leading-none">
                  Common <br />
                  Questions.
                </h2>
                <p className="text-gray-500 dark:text-gray-400 text-lg">
                  Can`t find what you are looking for? Check our documentation
                  on GitHub.
                </p>
              </div>
            </div>

            <div className="lg:w-2/3 space-y-4">
              {faqs.map((faq, i) => (
                <div
                  key={i}
                  className="border-b border-gray-100 dark:border-white/5 last:border-0"
                >
                  <button
                    onClick={() => setOpenIndex(openIndex === i ? null : i)}
                    className="w-full py-8 flex items-center justify-between text-left group"
                  >
                    <span className="text-xl md:text-2xl font-bold tracking-tight group-hover:text-lime-500 transition-colors">
                      {faq.q}
                    </span>
                    <div
                      className={`p-2 rounded-full transition-transform duration-300 ${openIndex === i ? "rotate-45 bg-lime-400 text-black" : "bg-gray-100 dark:bg-white/5 text-gray-500"}`}
                    >
                      <Plus className="w-6 h-6" />
                    </div>
                  </button>
                  <AnimatePresence>
                    {openIndex === i && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: "easeInOut" }}
                        className="overflow-hidden"
                      >
                        <p className="pb-8 text-lg text-gray-500 dark:text-gray-400 leading-relaxed max-w-2xl">
                          {faq.a}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-6">
        <div className="container mx-auto max-w-6xl">
          <div className="relative rounded-[3rem] overflow-hidden bg-black dark:bg-lime-400 p-8 md:p-20 text-center">
            {/* Background elements for the CTA box */}
            <div className="absolute inset-0 opacity-20 pointer-events-none">
              <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-white/20 to-transparent" />
            </div>

            <div className="relative z-10">
              <h2 className="text-4xl md:text-7xl font-black tracking-tighter mb-8 text-white dark:text-black leading-none">
                SHARE WITHOUT <br />
                THE ANXIETY.
              </h2>
              <p className="text-lg md:text-xl mb-12 text-gray-400 dark:text-black/70 max-w-xl mx-auto font-medium">
                Download BlindSpot today and focus on your content, not your
                secrets.
              </p>

              <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
                <motion.a
                  href="#download"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-full sm:w-auto px-10 py-5 bg-lime-400 dark:bg-black text-black dark:text-white font-black rounded-2xl flex items-center justify-center gap-3 text-lg transition-shadow hover:shadow-2xl hover:shadow-lime-400/40"
                >
                  <Download className="w-5 h-5" />
                  Get BlindSpot
                </motion.a>
                <motion.a
                  href="https://github.com/lcc33/blindspot-app"
                  target="_blank"
                  className="w-full sm:w-auto px-10 py-5 bg-white/10 dark:bg-black/10 backdrop-blur-md border border-white/20 dark:border-black/10 text-white dark:text-black font-bold rounded-2xl flex items-center justify-center gap-3 text-lg"
                >
                  <Github className="w-5 h-5" />
                  Star on GitHub
                </motion.a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-20 border-t border-gray-100 dark:border-white/5">
        <div className="container mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-10">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-black dark:bg-white rounded-xl flex items-center justify-center">
              <Image src="/logo.png" alt="Logo" width={24} height={24} />
            </div>
            <span className="text-2xl font-black">BlindSpot</span>
          </div>
          <p className="text-gray-500 font-medium">
            © 2026. MIT Licensed. Open Source.
          </p>
          <div className="flex gap-8 font-bold">
            <a href="#" className="hover:text-lime-500 transition-colors">
              Twitter
            </a>
            <a
              href="https://github.com/lcc33/blindspot-app"
              className="hover:text-lime-500 transition-colors"
            >
              GitHub
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}