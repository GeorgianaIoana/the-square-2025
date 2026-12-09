/** Every "Programează-te" button calls this; BookingDialog (mounted once in App) listens. */
export const OPEN_BOOKING_EVENT = "open-booking";

export function openBooking(): void {
  window.dispatchEvent(new CustomEvent(OPEN_BOOKING_EVENT));
}
