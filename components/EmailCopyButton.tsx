"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";
import { site } from "@/lib/site";

export function EmailCopyButton() {
  const [copied, setCopied] = useState(false);

  const onClick = async () => {
    try {
      await navigator.clipboard.writeText(site.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${site.email}`;
    }
  };

  return (
    <button
      type="button"
      onClick={onClick}
      aria-label="Copy email to clipboard"
      className="group inline-flex items-center gap-2 font-mono text-xs text-text hover:text-accent transition-colors"
    >
      <span>{site.email}</span>
      {copied ? (
        <Check size={13} strokeWidth={1.5} className="text-accent" />
      ) : (
        <Copy
          size={13}
          strokeWidth={1.5}
          className="text-text-faint group-hover:text-accent transition-colors"
        />
      )}
    </button>
  );
}
