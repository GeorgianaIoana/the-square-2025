import { useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import { ArrowLeft, Check, UserRound, X } from "lucide-react";
import { useLanguage } from "../contexts/LanguageContext";
import { teamMembersData } from "../data/team";
import { submitWeb3Form } from "../utils/web3forms";
import { choiceButtonClass, inputClass, labelClass, submitButtonClass } from "./ui/formStyles";
import { ConsentCheckbox, SendingLabel } from "./ui/FormParts";

type Format = "fizic" | "online";
type Kind = "grupa" | "individual";
type Audience = "copii" | "adulti";
// 0 format, 1 group/individual, 2 kids/adults, 3 coach, 4 contact, 5 thank-you
type Step = 0 | 1 | 2 | 3 | 4 | 5;
const DONE: Step = 5;
const TOTAL_QUESTIONS = 5;
const NO_PREFERENCE = "none";

interface BookingFlowProps {
  /** Shows the × button (dialog). */
  onClose?: () => void;
  /** Label + action of the button on the thank-you screen. */
  doneLabel: string;
  onDone: () => void;
}

/**
 * The "Programează-te" questions, one per screen; answers are emailed to the club
 * via Web3Forms. Used by the overlay (BookingDialog) and the /programare page.
 * Fields, consent and submit button share styles with the contact form (ui/formStyles).
 */
export default function BookingFlow({ onClose, doneLabel, onDone }: BookingFlowProps) {
  const { t, language } = useLanguage();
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
  const rootRef = useRef<HTMLDivElement>(null);
  const firstRender = useRef(true);

  // After each step change, focus the step's main field, or the container (no stray focus rings).
  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false;
      if (!onClose) return; // on the page, don't steal focus on load
    }
    const target = rootRef.current?.querySelector<HTMLElement>("[data-autofocus]") ?? rootRef.current;
    target?.focus({ preventScroll: !onClose });
  }, [step, onClose]);

  const choose = <T,>(setter: (v: T) => void, value: T, next: Step) => {
    setter(value);
    setStep(next);
  };
  const back = () => setStep((s) => (s > 0 ? ((s - 1) as Step) : s));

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
    if (result.ok) setStep(DONE);
    else setError(true);
  };

  const twoChoices = "grid grid-cols-1 min-[360px]:grid-cols-2 gap-3 sm:gap-4";

  return (
    <div ref={rootRef} tabIndex={-1} className="outline-none font-archivo text-[#233d36]">
      {/* Top bar: back, progress, close */}
      <div className="flex items-center justify-between gap-3 mb-6 sm:mb-8 min-h-[40px]">
        <div className="w-24">
          {step > 0 && step < DONE && (
            <button
              type="button"
              onClick={back}
              className="inline-flex items-center gap-1.5 text-sm font-medium tracking-wide px-2 py-2 -ml-2 rounded-lg transition-colors duration-200 hover:bg-white/50"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              {t("booking.back")}
            </button>
          )}
        </div>
        {step < DONE && (
          <div className="flex gap-1.5" role="progressbar" aria-valuemin={1} aria-valuemax={TOTAL_QUESTIONS} aria-valuenow={step + 1}>
            {Array.from({ length: TOTAL_QUESTIONS }, (_, i) => (
              <span
                key={i}
                className={`h-1.5 rounded-full transition-all duration-300 ${i <= step ? "w-5 sm:w-6 bg-[#233d36]" : "w-2.5 sm:w-3 bg-[#233d36]/25"}`}
              />
            ))}
          </div>
        )}
        <div className="w-24 flex justify-end">
          {onClose && (
            <button
              type="button"
              onClick={onClose}
              aria-label={t("booking.close")}
              className="p-2 -mr-2 rounded-lg transition-colors duration-200 hover:bg-white/50"
            >
              <X className="w-5 h-5" aria-hidden="true" />
            </button>
          )}
        </div>
      </div>

      {step === 0 && (
        <Question title={t("booking.q1")}>
          <div className={twoChoices}>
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
          <div className={twoChoices}>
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
          <div className={twoChoices}>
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
          <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 gap-x-2 gap-y-4 sm:gap-y-5">
            {teamMembersData.map((m) => (
              <CoachTile key={m.avatar} label={m.name} selected={coach === m.avatar} onClick={() => choose(setCoach, m.avatar, 4)}>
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
              <span className="w-16 h-16 sm:w-[72px] sm:h-[72px] rounded-full bg-white flex items-center justify-center">
                <UserRound className="w-7 h-7" aria-hidden="true" />
              </span>
            </CoachTile>
          </div>
        </Question>
      )}

      {step === 4 && (
        <form onSubmit={handleSubmit}>
          <Question title={t("booking.q4")}>
            <div className="space-y-4 sm:space-y-6 text-left">
              <div>
                <label htmlFor="booking-name" className={labelClass}>
                  {t("booking.name")} <span className="text-red-500">*</span>
                </label>
                <input
                  id="booking-name"
                  data-autofocus
                  required
                  autoComplete="name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className={inputClass}
                />
              </div>
              <div>
                <label htmlFor="booking-email" className={labelClass}>
                  {t("booking.email")} <span className="text-red-500">*</span>
                </label>
                <input
                  id="booking-email"
                  type="email"
                  required
                  autoComplete="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className={inputClass}
                />
              </div>
              <div>
                <label htmlFor="booking-phone" className={labelClass}>
                  {t("booking.phone")} <span className="text-red-500">*</span>
                </label>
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
              </div>
              <input type="text" name="botcheck" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />
              <ConsentCheckbox
                id="booking-consent"
                checked={consent}
                onChange={setConsent}
                text={t("booking.consent")}
                linkText={t("booking.privacy")}
              />
            </div>
          </Question>
          {error && (
            <p role="alert" className="mt-4 px-4 py-3 rounded-lg text-sm font-medium bg-red-50 text-red-700 border border-red-200">
              {t("booking.error")}
            </p>
          )}
          <div className="text-center pt-6 sm:pt-8">
            <button type="submit" disabled={sending || !consent} className={submitButtonClass}>
              {sending ? <SendingLabel>{t("booking.sending")}</SendingLabel> : t("booking.submit")}
            </button>
          </div>
        </form>
      )}

      {step === DONE && (
        <div className="text-center py-4 sm:py-6" aria-live="polite">
          <span className="mx-auto mb-6 w-16 h-16 rounded-full bg-[#233d36] text-[#badad5] flex items-center justify-center">
            <Check className="w-8 h-8" aria-hidden="true" />
          </span>
          <p id="booking-question" className="text-xl sm:text-2xl font-semibold tracking-[0.05em] leading-snug max-w-sm mx-auto">
            {t("booking.thanks")}
          </p>
          <div className="pt-8">
            <button type="button" data-autofocus onClick={onDone} className={submitButtonClass}>
              {doneLabel}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

function Question({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="text-center">
      <h2 id="booking-question" className="text-xl sm:text-2xl font-semibold tracking-[0.05em] leading-snug mb-6 sm:mb-8">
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
    <button type="button" onClick={onClick} aria-pressed={selected} className={choiceButtonClass(selected)}>
      {children}
      {hint && (
        <span className={`text-xs font-normal tracking-wide ${selected ? "text-[#badad5]/80" : "text-[#233d36]/70"}`}>{hint}</span>
      )}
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
      className="group flex flex-col items-center gap-2 rounded-lg p-1.5 transition-all duration-300 touch-manipulation active:scale-95"
    >
      <span
        className={`rounded-full p-[3px] transition-colors duration-300 ${selected ? "bg-[#233d36]" : "bg-transparent group-hover:bg-[#233d36]/30"}`}
      >
        {children}
      </span>
      <span className="text-xs leading-tight font-medium tracking-wide">{label}</span>
    </button>
  );
}
