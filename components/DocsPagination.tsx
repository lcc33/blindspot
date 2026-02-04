"use client";

import { usePathname } from "next/navigation";
import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { sidebarLinks } from "./DocsSidebar";

export default function DocsPagination() {
  const pathname = usePathname();

  // Flatten the sidebar links to find current, prev, and next
  const allLinks = sidebarLinks.flatMap((group) => group.items);
  const currentIndex = allLinks.findIndex((link) => link.href === pathname);

  const prev = currentIndex > 0 ? allLinks[currentIndex - 1] : null;
  const next = currentIndex < allLinks.length - 1 ? allLinks[currentIndex + 1] : null;

  if (currentIndex === -1) return null;

  return (
    <div className="mt-16 pt-8 border-t border-gray-100 dark:border-white/5 flex flex-col sm:flex-row gap-4 justify-between">
      {prev ? (
        <Link
          href={prev.href}
          className="group flex flex-col gap-2 p-4 rounded-2xl border border-gray-100 dark:border-white/5 hover:border-lime-400/50 transition-all text-left sm:max-w-[240px] w-full"
        >
          <span className="text-[10px] font-black uppercase tracking-widest text-gray-400 flex items-center gap-1">
            <ChevronLeft className="w-3 h-3" /> Previous
          </span>
          <span className="font-bold text-gray-700 dark:text-gray-200 group-hover:text-lime-500 transition-colors">
            {prev.name}
          </span>
        </Link>
      ) : (
        <div /> 
      )}

      {next && (
        <Link
          href={next.href}
          className="group flex flex-col gap-2 p-4 rounded-2xl border border-gray-100 dark:border-white/5 hover:border-lime-400/50 transition-all text-right sm:max-w-[240px] w-full"
        >
          <span className="text-[10px] font-black uppercase tracking-widest text-gray-400 flex items-center justify-end gap-1">
            Next <ChevronRight className="w-3 h-3" />
          </span>
          <span className="font-bold text-gray-700 dark:text-gray-200 group-hover:text-lime-500 transition-colors">
            {next.name}
          </span>
        </Link>
      )}
    </div>
  );
}