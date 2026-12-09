import type { ReactNode } from "react";
import { Link } from "react-router-dom";

/** Consent card with the custom checkbox used by both the contact and booking forms. */
export function ConsentCheckbox({
  id,
  checked,
  onChange,
  text,
  linkText,
  onLinkClick,
}: {
  id: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
  text: string;
  linkText: string;
  onLinkClick?: () => void;
}) {
  return (
    <label
      htmlFor={id}
      className="group flex items-start gap-3 sm:gap-3.5 cursor-pointer select-none rounded-lg border sm:border-2 border-[#233d36]/15 bg-white/40 px-3.5 py-3 sm:px-4 sm:py-3.5 text-left transition-all duration-300 ease-in-out hover:bg-white/80 hover:border-[#233d36]/40 hover:shadow-md focus-within:ring-2 focus-within:ring-[#233d36]/20 focus-within:border-[#233d36]"
    >
      <input
        type="checkbox"
        id={id}
        name="consent"
        required
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
        className="sr-only peer"
      />
      <span
        aria-hidden="true"
        className={`mt-px sm:mt-0.5 flex h-5 w-5 sm:h-[18px] sm:w-[18px] shrink-0 items-center justify-center rounded border-2 transition-all duration-200 ${
          checked ? "border-[#233d36] bg-[#233d36]" : "border-[#233d36]/40 bg-white group-hover:border-[#233d36]/60"
        }`}
      >
        <svg
          className={`h-3 w-3 text-white transition-all duration-200 ${checked ? "opacity-100 scale-100" : "opacity-0 scale-75"}`}
          viewBox="0 0 12 12"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M2 6l3 3 5-5" />
        </svg>
      </span>
      <span className="text-sm leading-[1.45] sm:leading-relaxed text-[#233d36]/80 font-archivo sm:tracking-wide">
        {text}{" "}
        <Link
          to="/privacy-policy"
          target="_blank"
          rel="noopener noreferrer"
          className="font-semibold text-[#233d36] underline decoration-[#233d36]/30 underline-offset-2 transition-all duration-200 hover:decoration-[#233d36]/70"
          onClick={(e) => {
            e.stopPropagation();
            onLinkClick?.();
          }}
        >
          {linkText}
        </Link>
        <span className="text-red-500 ml-0.5">*</span>
      </span>
    </label>
  );
}

/** Spinner + label shown inside a submit button while sending. */
export function SendingLabel({ children }: { children: ReactNode }) {
  return (
    <span className="flex items-center justify-center gap-2">
      <svg className="animate-spin h-5 w-5" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" aria-hidden="true">
        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
        <path
          className="opacity-75"
          fill="currentColor"
          d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
        />
      </svg>
      {children}
    </span>
  );
}
