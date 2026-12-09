import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { useLanguage } from "../contexts/LanguageContext";
import { OPEN_BOOKING_EVENT } from "../utils/booking";
import BookingFlow from "./BookingFlow";

/**
 * Overlay version of the booking form, opened by every "Programează-te" button.
 * The same form also lives on its own page at /programare (for social-media bios).
 */
export default function BookingDialog() {
  const { t } = useLanguage();
  const [open, setOpen] = useState(false);
  const openerRef = useRef<HTMLElement | null>(null);

  const close = useCallback(() => {
    setOpen(false);
    openerRef.current?.focus?.();
  }, []);

  useEffect(() => {
    const onOpen = () => {
      openerRef.current = document.activeElement as HTMLElement | null;
      setOpen(true);
    };
    window.addEventListener(OPEN_BOOKING_EVENT, onOpen);
    return () => window.removeEventListener(OPEN_BOOKING_EVENT, onOpen);
  }, []);

  // While open: Esc closes and the page behind doesn't scroll.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
    };
    document.addEventListener("keydown", onKey);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = previousOverflow;
    };
  }, [open, close]);

  if (!open) return null;

  // Portal to <body> so the dialog sits above every floating button (WhatsApp, cookie icon).
  return createPortal(
    <div
      className="fixed inset-0 z-[2147483000] flex items-end sm:items-center justify-center bg-black/50 backdrop-blur-sm sm:p-6"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) close();
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="booking-question"
        className="relative w-full sm:max-w-xl max-h-[calc(100dvh-1.5rem)] sm:max-h-[90dvh] overflow-y-auto overscroll-contain scroll-pb-24 sm:scroll-pb-0 bg-[#B8C5E6] rounded-t-2xl sm:rounded-xl shadow-xl px-5 pt-5 pb-[max(1.5rem,env(safe-area-inset-bottom))] sm:px-10 sm:py-10"
      >
        <BookingFlow onClose={close} doneLabel={t("booking.close")} onDone={close} />
      </div>
    </div>,
    document.body,
  );
}
