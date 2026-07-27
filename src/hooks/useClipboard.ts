import { useCallback, useEffect, useRef, useState } from "react";

export type CopyState = "idle" | "copying" | "copied" | "error";

interface UseClipboardOptions {
  /** How long the "copied" state remains visible before resetting. */
  resetDelay?: number;
}

/**
 * Clipboard copy with explicit state machine + fallback for non-secure
 * contexts where navigator.clipboard may be unavailable.
 */
export function useClipboard({ resetDelay = 2200 }: UseClipboardOptions = {}) {
  const [state, setState] = useState<CopyState>("idle");
  const timer = useRef<number | null>(null);

  const clearTimer = () => {
    if (timer.current !== null) {
      window.clearTimeout(timer.current);
      timer.current = null;
    }
  };

  useEffect(() => clearTimer, []);

  const copy = useCallback(
    async (text: string): Promise<boolean> => {
      clearTimer();
      setState("copying");
      try {
        if (
          typeof navigator !== "undefined" &&
          navigator.clipboard?.writeText
        ) {
          await navigator.clipboard.writeText(text);
        } else {
          const ta = document.createElement("textarea");
          ta.value = text;
          ta.setAttribute("readonly", "");
          ta.style.position = "fixed";
          ta.style.opacity = "0";
          document.body.appendChild(ta);
          ta.select();
          document.execCommand("copy");
          document.body.removeChild(ta);
        }
        setState("copied");
        timer.current = window.setTimeout(
          () => setState("idle"),
          resetDelay,
        );
        return true;
      } catch {
        setState("error");
        timer.current = window.setTimeout(
          () => setState("idle"),
          resetDelay,
        );
        return false;
      }
    },
    [resetDelay],
  );

  const reset = useCallback(() => {
    clearTimer();
    setState("idle");
  }, []);

  return { state, copy, reset };
}
