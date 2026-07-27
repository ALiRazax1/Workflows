import { useEffect, useRef, useState } from "react";
import { Check, Copy, AlertCircle, Loader2 } from "lucide-react";
import { useClipboard, type CopyState } from "../hooks/useClipboard";

interface CopyButtonProps {
  text: string;
  /** Optional label override for the idle state. */
  label?: string;
  className?: string;
}

/**
 * Prominent copy-to-clipboard button with a 4-state UI:
 * idle → copying → copied (green check) → idle.
 * On success it also surfaces a micro-copy tooltip guiding the user
 * to paste into an empty n8n canvas.
 */
export default function CopyButton({
  text,
  label = "Copy Workflow JSON",
  className = "",
}: CopyButtonProps) {
  const { state, copy } = useClipboard({ resetDelay: 2600 });
  const [showTip, setShowTip] = useState(false);
  const tipTimer = useRef<number | null>(null);

  useEffect(() => {
    if (state === "copied") {
      setShowTip(true);
      if (tipTimer.current) window.clearTimeout(tipTimer.current);
      tipTimer.current = window.setTimeout(() => setShowTip(false), 2600);
    } else if (state === "idle") {
      setShowTip(false);
    }
    return () => {
      if (tipTimer.current) window.clearTimeout(tipTimer.current);
    };
  }, [state]);

  const content: Record<
    CopyState,
    { icon: typeof Copy; text: string; classes: string }
  > = {
    idle: {
      icon: Copy,
      text: label,
      classes:
        "border-indigo-400/30 bg-indigo-500/15 text-indigo-100 hover:border-indigo-300/50 hover:bg-indigo-500/25",
    },
    copying: {
      icon: Loader2,
      text: "Copying…",
      classes:
        "border-white/15 bg-white/10 text-slate-200 cursor-wait",
    },
    copied: {
      icon: Check,
      text: "Copied!",
      classes:
        "border-emerald-400/40 bg-emerald-500/20 text-emerald-200",
    },
    error: {
      icon: AlertCircle,
      text: "Copy failed",
      classes:
        "border-rose-400/40 bg-rose-500/15 text-rose-200",
    },
  };

  const current = content[state];
  const Icon = current.icon;
  const spinning = state === "copying";

  return (
    <div className="relative inline-block">
      <button
        type="button"
        onClick={() => copy(text)}
        disabled={state === "copying"}
        aria-live="polite"
        className={`inline-flex items-center justify-center gap-2 rounded-xl border px-5 py-3 text-sm font-semibold transition-all duration-300 disabled:cursor-not-allowed ${current.classes} ${className}`}
      >
        <Icon
          className={`h-4 w-4 ${spinning ? "animate-spin" : ""}`}
          aria-hidden="true"
        />
        {current.text}
      </button>

      {/* Micro-copy tooltip */}
      {showTip && (
        <div
          role="status"
          className="fade-in absolute left-1/2 top-full z-20 mt-2 w-72 -translate-x-1/2 rounded-lg border border-emerald-400/30 bg-emerald-950/90 px-3 py-2 text-center text-xs text-emerald-100 shadow-lg shadow-emerald-950/50 backdrop-blur-md"
        >
          <span className="font-medium text-emerald-300">Copied!</span> Press
          Ctrl+V in an empty n8n canvas to import.
          {/* arrow */}
          <span className="absolute -top-1 left-1/2 h-2 w-2 -translate-x-1/2 rotate-45 border-l border-t border-emerald-400/30 bg-emerald-950/90" />
        </div>
      )}
    </div>
  );
}
