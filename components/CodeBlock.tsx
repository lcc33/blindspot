"use client";

import { useState } from "react";
import { Check, Copy, Terminal } from "lucide-react";

interface CodeBlockProps {
  code: string;
  language?: string;
  filename?: string;
}

export default function CodeBlock({ code, language = "bash", filename }: CodeBlockProps) {
  const [copied, setCopied] = useState(false);

  const copyToClipboard = async () => {
    await navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="my-8 overflow-hidden rounded-2xl border border-gray-200 dark:border-white/10 bg-gray-50 dark:bg-[#0A0A0A]">
      {/* Window Header */}
      <div className="flex items-center justify-between px-4 py-3 bg-white dark:bg-white/5 border-b border-gray-200 dark:border-white/10">
        <div className="flex items-center gap-2">
          <Terminal className="w-4 h-4 text-gray-400" />
          <span className="text-xs font-mono text-gray-500">{filename || language}</span>
        </div>
        <button
          onClick={copyToClipboard}
          className="p-1.5 hover:bg-gray-100 dark:hover:bg-white/10 rounded-md transition-colors"
          title="Copy code"
        >
          {copied ? (
            <Check className="w-3.5 h-3.5 text-lime-500" />
          ) : (
            <Copy className="w-3.5 h-3.5 text-gray-400" />
          )}
        </button>
      </div>

      {/* Code Area */}
      <div className="p-5 overflow-x-auto">
        <pre className="font-mono text-sm leading-6 text-gray-800 dark:text-gray-300">
          <code>{code}</code>
        </pre>
      </div>
    </div>
  );
}