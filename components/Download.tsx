"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Apple, Chrome, Monitor, Download, Github } from "lucide-react";

export default function DownloadSection() {
  const [userOS, setUserOS] = useState<string>("");

  useEffect(() => {
    const ua = window.navigator.userAgent.toLowerCase();
    let detected = "";
    if (ua.includes("win")) detected = "Windows";
    else if (ua.includes("mac")) detected = "macOS";
    else if (ua.includes("linux")) detected = "Linux";

    if (detected) {
      // Use requestAnimationFrame to move the update out of the immediate render cycle
      requestAnimationFrame(() => {
        setUserOS(detected);
      });
    }
  }, []);

  const platforms = [
    {
      name: "macOS",
      icon: Apple,
      version: "Universal (M1 & Intel)",
      link: "#",
    },
    {
      name: "Windows",
      icon: Chrome,
      version: "Windows 10+",
      link: "#",
    },
    {
      name: "Linux",
      icon: Monitor,
      version: "AppImage / DEB",
      link: "#",
    },
  ];

  return (
    <section id="download" className="py-24">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">Download BlindSpot</h2>
          <p className="text-gray-500">
            Free, open-source, and runs 100% locally.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {platforms.map((p, index) => {
            const isRecommended = userOS === p.name;

            return (
              <motion.a
                key={p.name}
                href={p.link}
                whileHover={{ y: -5 }}
                className={`relative p-8 rounded-3xl border-2 transition-all duration-300 flex flex-col items-center text-center ${
                  isRecommended
                    ? "border-lime-400 bg-lime-400/5 shadow-xl shadow-lime-400/10"
                    : "border-gray-200 dark:border-gray-800"
                }`}
              >
                {isRecommended && (
                  <div className="absolute -top-3 px-3 py-1 bg-lime-400 text-black text-[10px] font-bold rounded-full">
                    YOUR OS
                  </div>
                )}
                <p.icon
                  className={`w-12 h-12 mb-4 ${isRecommended ? "text-lime-500" : "text-gray-400"}`}
                />
                <h3 className="text-xl font-bold">{p.name}</h3>
                <p className="text-sm text-gray-500 mb-6">{p.version}</p>
                <div
                  className={`mt-auto px-6 py-2 rounded-xl font-bold text-sm ${
                    isRecommended
                      ? "bg-lime-400 text-black"
                      : "bg-gray-100 dark:bg-gray-800"
                  }`}
                >
                  Download
                </div>
              </motion.a>
            );
          })}
        </div>
      </div>
    </section>
  );
}
