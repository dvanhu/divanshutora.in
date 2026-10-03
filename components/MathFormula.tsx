"use client";

import React, { useMemo, useState } from "react";
import katex from "katex";
import { Check, Copy } from "lucide-react";

interface MathFormulaProps {
  math: string;
  block?: boolean;
  className?: string;
  allowCopy?: boolean;
}

export default function MathFormula({
  math,
  block = false,
  className = "",
  allowCopy = false,
}: MathFormulaProps) {
  const [copied, setCopied] = useState(false);

  const html = useMemo(() => {
    try {
      return katex.renderToString(math, {
        displayMode: block,
        throwOnError: false,
        strict: false,
      });
    } catch {
      return `<code class="text-rose-600 font-mono text-sm">${math}</code>`;
    }
  }, [math, block]);

  const handleCopy = (e: React.MouseEvent) => {
    e.stopPropagation();
    navigator.clipboard.writeText(math);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  if (block) {
    return (
      <div className={`relative group my-4 ${className}`}>
        <div
          className="p-4 bg-slate-900/5 dark:bg-slate-950/40 border border-slate-200/80 rounded-xl overflow-x-auto text-center text-slate-900 shadow-2xs"
          dangerouslySetInnerHTML={{ __html: html }}
        />
        {allowCopy && (
          <button
            onClick={handleCopy}
            title="Copy LaTeX equation"
            className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity p-1.5 rounded-lg bg-white/90 border border-slate-200 text-slate-600 hover:text-slate-900 hover:bg-white shadow-xs text-xs flex items-center gap-1"
          >
            {copied ? (
              <>
                <Check className="w-3.5 h-3.5 text-emerald-600" />
                <span className="text-[10px] text-emerald-600 font-medium">Copied</span>
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5" />
                <span className="text-[10px] font-mono">LaTeX</span>
              </>
            )}
          </button>
        )}
      </div>
    );
  }

  return (
    <span
      className={`inline-block align-middle ${className}`}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}
