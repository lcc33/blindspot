"use client";

import {
  Book,
  Terminal,
  Shield,
  Cpu,
  ChevronRight,
  X,
  Home,
} from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

export const sidebarLinks = [
  {
    group: "Getting Started",
    items: [
      { name: "Home", href: "/", icon: Home },
      { name: "Introduction", href: "/docs", icon: Book },
      { name: "Installation", href: "/docs/install", icon: Terminal },
    ],
  },
  {
    group: "Core Concepts",
    items: [
      { name: "How Masking Works", href: "/docs/masking", icon: Shield },
      { name: "Performance", href: "/docs/performance", icon: Cpu },
    ],
  },
];

export default function DocsSidebar({ closeMenu }: { closeMenu?: () => void }) {
  const pathname = usePathname();

  return (
    <nav className="space-y-8">
      {sidebarLinks.map((group) => (
        <div key={group.group}>
          <h5 className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-400 mb-4 px-3">
            {group.group}
          </h5>
          <ul className="space-y-1">
            {group.items.map((item) => {
              const isActive = pathname === item.href;
              return (
                <li key={item.name}>
                  <Link
                    href={item.href}
                    onClick={closeMenu}
                    className={`flex items-center gap-3 px-3 py-2 rounded-xl text-sm font-medium transition-all group ${
                      isActive
                        ? "bg-lime-400 text-black shadow-lg shadow-lime-400/20"
                        : "hover:bg-gray-100 dark:hover:bg-white/5 text-gray-600 dark:text-gray-400"
                    }`}
                  >
                    <item.icon
                      className={`w-4 h-4 ${isActive ? "text-black" : "text-gray-400 group-hover:text-lime-500"}`}
                    />
                    {item.name}
                    {!isActive && (
                      <ChevronRight className="w-3 h-3 ml-auto opacity-0 group-hover:opacity-100 transition-opacity" />
                    )}
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      ))}
    </nav>
  );
}
