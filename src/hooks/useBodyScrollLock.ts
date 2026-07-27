import { useEffect } from "react";

/**
 * Locks body scroll while a modal/drawer is open and restores the
 * original overflow on cleanup. Safe to call with `false` to no-op.
 */
export function useBodyScrollLock(active: boolean) {
  useEffect(() => {
    if (!active) return;
    const { body } = document;
    const original = body.style.overflow;
    body.style.overflow = "hidden";
    return () => {
      body.style.overflow = original;
    };
  }, [active]);
}
