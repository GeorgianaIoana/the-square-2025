import { useEffect, useRef } from "react";

/**
 * Hover dropdowns don't work on touch screens (tablets in landscape get the desktop menu).
 * There, the first tap on the trigger opens the dropdown and a second tap follows the
 * trigger's own action; a tap anywhere else closes it. On mouse devices nothing changes.
 */
export function useTapDropdown(open: boolean, setOpen: (open: boolean) => void) {
  const containerRef = useRef<HTMLDivElement>(null);
  const openedByTap = useRef(false);

  useEffect(() => {
    if (!open) {
      openedByTap.current = false;
      return;
    }
    const onPointerDown = (e: PointerEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("pointerdown", onPointerDown);
    return () => document.removeEventListener("pointerdown", onPointerDown);
  }, [open, setOpen]);

  /** Returns true when the tap was used to open the dropdown (skip the trigger's action). */
  const handleTriggerTap = () => {
    const touchOnly = typeof window.matchMedia === "function" && window.matchMedia("(hover: none)").matches;
    if (!touchOnly) return false;
    if (!openedByTap.current) {
      openedByTap.current = true;
      setOpen(true);
      return true;
    }
    setOpen(false);
    return false;
  };

  return { containerRef, handleTriggerTap };
}
