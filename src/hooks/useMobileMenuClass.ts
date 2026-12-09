import { useEffect } from "react";

/**
 * Marks <html> with `mobile-menu-open` while the phone menu is open. index.css uses it to
 * hide the floating WhatsApp bubble, which otherwise sits on top of the menu's "Book Now"
 * button (the menu has its own Contact entry). Used by both headers (Header.tsx and the
 * home page header in App.tsx).
 */
export function useMobileMenuClass(open: boolean) {
  useEffect(() => {
    document.documentElement.classList.toggle("mobile-menu-open", open);
    return () => document.documentElement.classList.remove("mobile-menu-open");
  }, [open]);
}
