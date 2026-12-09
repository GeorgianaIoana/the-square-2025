import { useCallback, useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { Link } from "react-router-dom";
import { ArrowLeft, Check, UserRound, X } from "lucide-react";
import { useLanguage } from "../contexts/LanguageContext";
import { teamMembersData } from "../data/team";
import { OPEN_BOOKING_EVENT } from "../utils/booking";
import { submitWeb3Form } from "../utils/web3forms";

type Format = "fizic" | "online";
type Kind = "grupa" | "individual";
type Audience = "copii" | "adulti";
// 0 format, 1 group/individual, 2 kids/adults, 3 coach, 4 contact, 5 thank-you
type Step = 0 | 1 | 2 | 3 | 4 | 5;
const DONE: Step = 5;

const NO_PREFERENCE = "none";
const TOTAL_QUESTIONS = 5;

/**
 * "Programează-te" form: one question per screen, answers emailed to the club via Web3Forms.
 * Colours follow openthesquare.ro: light purple background, dark green text.
 */
export default function BookingDialog() {
  const { t, language } = useLanguage();
  const [open, setOpen] = useState(false);
  const [step, setStep] = useState<Step>(0);
  const [format, setFormat] = useState<Format | null>(null);
  const [kind, setKind] = useState<Kind | null>(null);
  const [audience, setAudience] = useState<Audience | null>(null);
  const [coach, setCoach] = useState<string | null>(null);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [consent, setConsent] = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState(false);
  const dialogRef = useRef<HTMLDivElement>(null);
  const openerRef = useRef<HTMLElement | null>(null);

  const reset = () => {
    setStep(0);
    setFormat(null);
    setKind(null);
    setAudience(null);
    setCoach(null);
    setName("");
    setEmail("");
    setPhone("");
    setConsent(false);
    setError(false);
  };

  const close = useCallback(() => {
    setOpen(false);
    openerRef.current?.focus?.();
  }, []);

  // Open from any "Programează-te" button.
  useEffect(() => {
    const onOpen = () => {
      openerRef.current = document.activeElement as HTMLElement | null;
      setStep((s) => (s === DONE ? 0 : s));
      setOpen(true);
    };
    window.addEventListener(OPEN_BOOKING_EVENT, onOpen);
    return () => window.removeEventListener(OPEN_BOOKING_EVENT, onOpen);
  }, []);

  // While open: Esc closes, page doesn't scroll, focus goes into the dialog.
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

  useEffect(() => {
    if (!open) return;
    // Focus the step's main field if it has one, otherwise the dialog itself
    // (so no focus ring lands on "Înapoi" or × when opened with the mouse).
    const target = dialogRef.current?.querySelector<HTMLElement>("[data-autofocus]") ?? dialogRef.current;
    target?.focus();
  }, [open, step]);

  if (!open) return null;

  const choose = <T,>(setter: (v: T) => void, value: T, next: Step) => {
    setter(value);
    setStep(next);
  };

  const coachName =
    coach === NO_PREFERENCE || coach === null
      ? "Nu are o preferință"
      : teamMembersData.find((m) => m.avatar === coach)?.name ?? coach;

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const honeypot = (e.currentTarget.elements.namedItem("botcheck") as HTMLInputElement | null)?.value;
    if (honeypot) return;
    setSending(true);
    setError(false);
    const result = await submitWeb3Form({
      subject: `Programare nouă: ${name.trim()} – THE SQUARE`,
      from_name: name.trim(),
      Participare: format === "online" ? "Online" : "Fizic (la club)",
      "Tip curs": kind === "individual" ? "Individual" : "Grupă (4–6 participanți)",
      "Cursuri pentru": audience === "copii" ? "Copii" : "Adulți",
      "Profesor preferat": coachName,
      Nume: name.trim(),
      email: email.trim(),
      Telefon: phone.trim(),
      "Limba site": language === "en" ? "Engleză" : "Română",
      Acord: "Da, a acceptat Politica de confidențialitate",
      botcheck: "",
    });
    setSending(false);
    if (result.ok) {
      setStep(DONE);
    } else {
      setError(true);
    }
  };

  const back = () => setStep((s) => (s > 0 ? ((s - 1) as Step) : s));

  // Portal to <body> so the dialog sits above every floating button (WhatsApp, cookie icon).
  return createPortal(
    <div
      className="fixed inset-0 z-[2147483000] flex items-end sm:items-center justify-center bg-black/50 backdrop-blur-sm sm:p-4"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) close();
      }}
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="booking-question"
        tabIndex={-1}
        className="outline-none relative w-full sm:max-w-xl max-h-[100dvh] overflow-y-auto bg-[#B8C5E6] text-[#233d36] font-archivo rounded-t-3xl sm:rounded-3xl shadow-2xl px-5 sm:px-10 pt-5 pb-8 sm:py-8"
      >
        {/* Top bar: back, progress, close */}
        <div className="flex items-center justify-between mb-6 sm:mb-8 min-h-[40px]">
          {step > 0 && step < DONE ? (
            <button
              type="button"
              onClick={back}
              className="inline-flex items-center gap-1.5 text-sm font-medium px-2 py-2 -ml-2 rounded-lg hover:bg-white/40"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              {t("booking.back")}
            </button>
          ) : (
            <span />
          )}
          {step < DONE && (
            <div className="flex gap-1.5" aria-label={`${step + 1} / ${TOTAL_QUESTIONS}`}>
              {Array.from({ length: TOTAL_QUESTIONS }, (_, i) => (
                <span
                  key={i}
                  className={`h-1.5 rounded-full transition-all ${i <= step ? "w-6 bg-[#233d36]" : "w-3 bg-[#233d36]/25"}`}
                />
              ))}
            </div>
          )}
          <button
            type="button"
            onClick={close}
            aria-label={t("booking.close")}
            className="p-2 -mr-2 rounded-full hover:bg-white/40"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        {step === 0 && (
          <Question title={t("booking.q1")}>
            <div className="grid grid-cols-2 gap-3 sm:gap-4">
              <Choice selected={format === "fizic"} onClick={() => choose(setFormat, "fizic", 1)}>
                {t("booking.inPerson")}
              </Choice>
              <Choice selected={format === "online"} onClick={() => choose(setFormat, "online", 1)}>
                {t("booking.online")}
              </Choice>
            </div>
          </Question>
        )}

        {step === 1 && (
          <Question title={t("booking.q2")}>
            <div className="grid grid-cols-2 gap-3 sm:gap-4">
              <Choice selected={kind === "grupa"} onClick={() => choose(setKind, "grupa", 2)} hint={t("booking.groupHint")}>
                {t("booking.group")}
              </Choice>
              <Choice selected={kind === "individual"} onClick={() => choose(setKind, "individual", 2)}>
                {t("booking.individual")}
              </Choice>
            </div>
          </Question>
        )}

        {step === 2 && (
          <Question title={t("booking.qAudience")}>
            <div className="grid grid-cols-2 gap-3 sm:gap-4">
              <Choice selected={audience === "copii"} onClick={() => choose(setAudience, "copii", 3)}>
                {t("booking.kids")}
              </Choice>
              <Choice selected={audience === "adulti"} onClick={() => choose(setAudience, "adulti", 3)}>
                {t("booking.adults")}
              </Choice>
            </div>
          </Question>
        )}

        {step === 3 && (
          <Question title={t("booking.q3")}>
            <div className="grid grid-cols-3 sm:grid-cols-5 gap-x-2 gap-y-4">
              {teamMembersData.map((m) => (
                <CoachTile
                  key={m.avatar}
                  label={m.name}
                  selected={coach === m.avatar}
                  onClick={() => choose(setCoach, m.avatar, 4)}
                >
                  <img
                    src={m.avatar}
                    alt=""
                    width={72}
                    height={72}
                    className="w-16 h-16 sm:w-[72px] sm:h-[72px] rounded-full object-cover"
                  />
                </CoachTile>
              ))}
              <CoachTile
                label={t("booking.noPreference")}
                selected={coach === NO_PREFERENCE}
                onClick={() => choose(setCoach, NO_PREFERENCE, 4)}
              >
                <span className="w-16 h-16 sm:w-[72px] sm:h-[72px] rounded-full bg-white/70 flex items-center justify-center">
                  <UserRound className="w-8 h-8" aria-hidden="true" />
                </span>
              </CoachTile>
            </div>
          </Question>
        )}

        {step === 4 && (
          <form onSubmit={handleSubmit} noValidate={false}>
            <Question title={t("booking.q4")}>
              <div className="space-y-3 text-left">
                <Field label={t("booking.name")} id="booking-name">
                  <input
                    id="booking-name"
                    data-autofocus
                    required
                    autoComplete="name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className={inputClass}
                  />
                </Field>
                <Field label={t("booking.email")} id="booking-email">
                  <input
                    id="booking-email"
                    type="email"
                    required
                    autoComplete="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className={inputClass}
                  />
                </Field>
                <Field label={t("booking.phone")} id="booking-phone">
                  <input
                    id="booking-phone"
                    type="tel"
                    required
                    autoComplete="tel"
                    pattern="[0-9+()\s.\-]{8,}"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className={inputClass}
                  />
                </Field>
                <input type="text" name="botcheck" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />
                <label className="flex items-start gap-2.5 text-sm pt-1 cursor-pointer">
                  <input
                    type="checkbox"
                    required
                    checked={consent}
                    onChange={(e) => setConsent(e.target.checked)}
                    className="mt-0.5 w-4 h-4 accent-[#233d36]"
                  />
                  <span>
                    {t("booking.consent")}{" "}
                    <Link to="/privacy-policy" onClick={close} className="underline font-semibold">
                      {t("booking.privacy")}
                    </Link>
                  </span>
                </label>
              </div>
            </Question>
            {error && (
              <p role="alert" className="mt-4 text-sm font-medium text-[#8a1c1c]">
                {t("booking.error")}
              </p>
            )}
            <button
              type="submit"
              disabled={sending}
              className="mt-6 w-full py-3.5 rounded-xl bg-[#233d36] text-white font-bold tracking-wide transition-opacity hover:opacity-90 disabled:opacity-60"
            >
              {sending ? t("booking.sending") : t("booking.submit")}
            </button>
          </form>
        )}

        {step === DONE && (
          <div className="text-center py-6" aria-live="polite">
            <span className="mx-auto mb-5 w-16 h-16 rounded-full bg-[#233d36] text-white flex items-center justify-center">
              <Check className="w-8 h-8" aria-hidden="true" />
            </span>
            <p id="booking-question" className="text-xl sm:text-2xl font-semibold leading-snug max-w-sm mx-auto">
              {t("booking.thanks")}
            </p>
            <button
              type="button"
              data-autofocus
              onClick={() => {
                close();
                reset();
              }}
              className="mt-8 px-8 py-3 rounded-xl border-2 border-[#233d36] font-bold hover:bg-white/40"
            >
              {t("booking.close")}
            </button>
          </div>
        )}
      </div>
    </div>,
    document.body,
  );
}

const inputClass =
  "w-full px-4 py-3 rounded-xl bg-white border border-[#233d36]/20 text-[#233d36] focus:outline-none focus:ring-2 focus:ring-[#233d36]";

function Question({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="text-center">
      <h2 id="booking-question" className="text-xl sm:text-2xl font-semibold leading-snug mb-6 sm:mb-8">
        {title}
      </h2>
      {children}
    </div>
  );
}

function Choice({
  selected,
  onClick,
  hint,
  children,
}: {
  selected: boolean;
  onClick: () => void;
  hint?: string;
  children: ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={selected}
      className={`min-h-[88px] sm:min-h-[104px] px-3 rounded-2xl border-2 border-[#233d36] flex flex-col items-center justify-center gap-1 font-semibold text-lg transition-colors ${
        selected ? "bg-[#233d36] text-white" : "bg-white/80 hover:bg-white"
      }`}
    >
      {children}
      {hint && <span className={`text-xs font-normal ${selected ? "text-white/80" : "text-[#233d36]/70"}`}>{hint}</span>}
    </button>
  );
}

function CoachTile({
  label,
  selected,
  onClick,
  children,
}: {
  label: string;
  selected: boolean;
  onClick: () => void;
  children: ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={selected}
      className="group flex flex-col items-center gap-1.5 rounded-2xl p-1.5 focus-visible:outline-2"
    >
      <span
        className={`rounded-full p-[3px] transition-colors ${selected ? "bg-[#233d36]" : "bg-transparent group-hover:bg-white/70"}`}
      >
        {children}
      </span>
      <span className="text-xs leading-tight font-medium">{label}</span>
    </button>
  );
}

function Field({ label, id, children }: { label: string; id: string; children: ReactNode }) {
  return (
    <div>
      <label htmlFor={id} className="block text-sm font-medium mb-1">
        {label}
      </label>
      {children}
    </div>
  );
}
