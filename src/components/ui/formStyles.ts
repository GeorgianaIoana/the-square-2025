/**
 * Shared form styles, so the contact form and the booking form look identical.
 * (Originally defined inline in Contact.tsx.)
 * Inputs stay at 16px on phones: below that iOS Safari zooms in on focus.
 */
export const labelClass =
  "block text-sm sm:text-base font-medium text-[#233d36] mb-1.5 sm:mb-2 transition-colors duration-200";

export const inputClass =
  "w-full px-4 py-3 sm:py-2.5 border-2 border-[#badad5] rounded-lg bg-white placeholder-[#233d36]/60 focus:outline-none focus:ring-2 focus:ring-[#233d36]/20 focus:border-[#233d36] text-base text-[#233d36] transition-all duration-300 ease-in-out hover:border-[#233d36]/40";

export const submitButtonClass =
  "w-full sm:w-auto px-8 py-3.5 bg-[#233d36] text-[#badad5] font-semibold rounded-lg hover:bg-[#a6b6e0] hover:text-[#233d36] hover:scale-105 hover:shadow-lg transition-all duration-300 ease-in-out text-sm sm:text-base touch-manipulation disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100 disabled:hover:shadow-none active:scale-95";

/** Large option button (booking form choices); same radius/border language as the inputs. */
export const choiceButtonClass = (selected: boolean) =>
  `w-full min-h-[84px] sm:min-h-[100px] px-3 sm:px-4 py-3 rounded-lg border-2 flex flex-col items-center justify-center gap-1 font-archivo font-semibold tracking-[0.05em] text-base sm:text-lg transition-all duration-300 ease-in-out touch-manipulation active:scale-95 ${
    selected
      ? "border-[#233d36] bg-[#233d36] text-[#badad5] shadow-lg"
      : "border-[#233d36]/30 bg-white text-[#233d36] hover:border-[#233d36] hover:shadow-md"
  }`;
