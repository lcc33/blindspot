"use client";

import { useState, useEffect } from "react";
import DocsPagination from "@/components/DocsPagination";
import Navbar from "@/components/Navbar";
import DocsSidebar from "@/components/DocsSidebar";
import { Menu, X } from "lucide-react";

export default function DocsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  return (
    <div className="min-h-screen bg-white dark:bg-[#050505]">
      {/* <Navbar /> */}

      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col md:flex-row gap-10">
          {/* Mobile Toggle Button */}
          <div className="md:hidden sticky top-5.25 z-30 py-4 bg-white/80 dark:bg-[#050505]/80 backdrop-blur-md border-b border-gray-100 dark:border-white/5">
            <button
              onClick={() => setIsSidebarOpen(true)}
              className="flex items-center gap-2 text-sm font-bold bg-gray-100 dark:bg-white/5 p-3 rounded-xl w-full"
            >
              <Menu className="w-5 h-5 text-white"  /> <span className="text-white"> Browse Documentation</span>
            </button>
          </div>

          {/* Desktop Sidebar */}
          <aside className="hidden md:block w-64 sticky top-24 h-[calc(100vh-120px)] overflow-y-auto pr-4 custom-scrollbar">
            <DocsSidebar />
          </aside>

          {/* Mobile Sidebar Overlay */}
          <div
            className={`fixed inset-0 z-[100] bg-black/60 backdrop-blur-sm transition-opacity md:hidden ${isSidebarOpen ? "opacity-100" : "opacity-0 pointer-events-none"}`}
            onClick={() => setIsSidebarOpen(false)}
          >
            <aside
              className={`absolute left-0 top-0 h-full w-72 bg-white dark:bg-black p-6 transition-transform ${isSidebarOpen ? "translate-x-0" : "-translate-x-full"}`}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between mb-8">
                <span className="font-bold tracking-tight">DOCS</span>
                <button
                  onClick={() => setIsSidebarOpen(false)}
                  className="p-2 bg-gray-100 dark:bg-white/5 rounded-lg"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <DocsSidebar closeMenu={() => setIsSidebarOpen(false)} />
            </aside>
          </div>

          {/* Main Content Area */}
          <main className="flex-1 py-10 md:py-12 max-w-4xl min-h-screen">
            <div className="prose prose-gray dark:prose-invert prose-headings:tracking-tighter prose-headings:font-black max-w-none">
              {children}
            </div>
            <DocsPagination />
          </main>
        </div>
      </div>
    </div>
  );
}
