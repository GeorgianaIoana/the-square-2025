import { useEffect, useMemo, useRef, useState, type FocusEvent, type FormEvent, type ReactNode } from "react";
import { ArrowLeft, Check, MapPin, Monitor, User, UserRound, Users, X, Backpack, Briefcase } from "lucide-react";
import { useLanguage } from "../contexts/LanguageContext";
import { teamMembersData, type Audience, type Format } from "../data/team";
import { submitWeb3Form } from "../utils/web3forms";
import { inputClass, labelClass } from "./ui/formStyles";
import { ConsentCheckbox, SendingLabel } from "./ui/FormParts";

type Kind = "grupa" | "individual";
// 0 format · 1 group/individual · 2 kids/adults · 3 coach · 4 weekly availability · 5 contact · 6 done
type Step = 0 | 1 | 2 | 3 | 4 | 5 | 6;
const DONE: Step = 6;
const TOTAL_QUESTIONS = 6;
const NO_PREFERENCE = "none";

const DAYS = ["mon", "tue", "wed", "thu", "fri", "sat", "sun"] as const;
type Day = (typeof DAYS)[number];
const DAY_RO: Record<Day, string> = { mon: "Luni", tue: "Marți", wed: "Miercuri", thu: "Joi", fri: "Vineri", sat: "Sâmbătă", sun: "Duminică" };
/** Two-hour ranges from 08:00 to 22:00. */
const SLOTS = ["08–09", "09–10", "10–11", "11–12", "12–13", "13–14", "14–15", "15–16", "16–17", "17–18", "18–19", "19–20", "20–21", "21–22"] as const;
type Slot = (typeof SLOTS)[number];

interface BookingFlowProps {
  /** Shows the × button (dialog). */
  onClose?: () => void;
  /** Label + action of the button on the thank-you screen. */
  doneLabel: string;
  onDone: () => void;
}

/**
 * "Programează-te": one question per screen, answers emailed to the club (Web3Forms).
 * The coach step only lists coaches who teach the chosen format and age group (data/team.ts).
 * Used by the overlay (BookingDialog) and the /programare page.
 */
export default function BookingFlow({ onClose, doneLabel, onDone }: BookingFlowProps) {
  const { t, language } = useLanguage();
  const [step, setStep] = useState<Step>(0);
  const [format, setFormat] = useState<Format | null>(null);
  const [kind, setKind] = useState<Kind | null>(null);
  const [audience, setAudience] = useState<Audience | null>(null);
  const [coach, setCoach] = useState<string | null>(null);
  const [days, setDays] = useState<Day[]>([]);
  const [slots, setSlots] = useState<Slot[]>([]);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [consent, setConsent] = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const firstRender = useRef(true);
  const advanceTimer = useRef<number | undefined>(undefined);

  useEffect(() => () => window.clearTimeout(advanceTimer.current), []);

  // After each step change, focus the step's main field, or the container (no stray focus rings).
  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false;
      if (!onClose) return; // on the page, don't steal focus on load
    }
    // On touch screens, focusing a text field pops the keyboard over half the sheet before
    // the person has even seen the question, so only buttons get autofocus there.
    const field = rootRef.current?.querySelector<HTMLElement>("[data-autofocus]");
    const isTextField = field instanceof HTMLInputElement;
    const touch = typeof window.matchMedia === "function" && window.matchMedia("(pointer: coarse)").matches;
    const target = field && !(isTextField && touch) ? field : rootRef.current;
    target?.focus({ preventScroll: !onClose });
  }, [step, onClose]);

  const coaches = useMemo(
    () =>
      teamMembersData.filter(
        (m) => (!format || m.formats.includes(format)) && (!audience || m.audiences.includes(audience)),
      ),
    [format, audience],
  );

  /** Select, show the checked state for a beat, then move on. */
  const choose = <T,>(setter: (v: T) => void, value: T, next: Step) => {
    setter(value);
    window.clearTimeout(advanceTimer.current);
    advanceTimer.current = window.setTimeout(() => setStep(next), 180);
  };
  // Changing format or age group can rule out the chosen coach.
  const chooseFormat = (v: Format) => {
    setCoach(null);
    choose(setFormat, v, 1);
  };
  const chooseAudience = (v: Audience) => {
    setCoach(null);
    choose(setAudience, v, 3);
  };
  const back = () => setStep((s) => (s > 0 ? ((s - 1) as Step) : s));
  // Functional update, so quick successive taps never drop a selection.
  const toggle = <T,>(value: T, set: (fn: (list: T[]) => T[]) => void) =>
    set((list) => (list.includes(value) ? list.filter((x) => x !== value) : [...list, value]));

  const coachName =
    coach === NO_PREFERENCE || coach === null
      ? null
      : teamMembersData.find((m) => m.avatar === coach)?.name ?? null;
  const dayNames = DAYS.filter((d) => days.includes(d)).map((d) => t(`booking.day.${d}`));
  const slotNames = SLOTS.filter((s) => slots.includes(s));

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
      "Profesor preferat": coachName ?? "Nu are o preferință",
      "Zile preferate": DAYS.filter((d) => days.includes(d)).map((d) => DAY_RO[d]).join(", "),
      "Interval orar": slotNames.join(", "),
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

  return (
    <div ref={rootRef} tabIndex={-1} className="outline-none font-archivo text-[#233d36]">
      {/* Header: back · step counter · close, with a slim progress bar underneath */}
      {step < DONE ? (
        <div className="mb-7 sm:mb-9">
          <div className="flex items-center justify-between h-9">
            <div className="w-20 sm:w-24">
              {step > 0 && (
                <button
                  type="button"
                  onClick={back}
                  className="inline-flex items-center gap-1.5 h-8 pl-1.5 pr-2.5 -ml-1.5 rounded-md text-[13px] font-medium text-[#3a5149] transition-colors duration-150 hover:text-[#233d36] hover:bg-white/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#233d36]/30"
                >
                  <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
                  {t("booking.back")}
                </button>
              )}
            </div>
            <p className="text-[13px] font-medium text-[#3a5149] tabular-nums whitespace-nowrap">
              {t("booking.stepOf").replace("{n}", String(step + 1)).replace("{total}", String(TOTAL_QUESTIONS))}
            </p>
            <div className="w-20 sm:w-24 flex justify-end">
              {onClose && (
                <button
                  type="button"
                  onClick={onClose}
                  aria-label={t("booking.close")}
                  className="inline-flex items-center justify-center w-8 h-8 -mr-1.5 rounded-md text-[#3a5149] transition-colors duration-150 hover:text-[#233d36] hover:bg-white/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#233d36]/30"
                >
                  <X className="w-4 h-4" aria-hidden="true" />
                </button>
              )}
            </div>
          </div>
          <div
            className="mt-3 h-1 rounded-full bg-[#233d36]/10 overflow-hidden"
            role="progressbar"
            aria-label={t("booking.stepOf").replace("{n}", String(step + 1)).replace("{total}", String(TOTAL_QUESTIONS))}
            aria-valuemin={1}
            aria-valuemax={TOTAL_QUESTIONS}
            aria-valuenow={step + 1}
          >
            <div
              className="h-full rounded-full bg-[#233d36] transition-[width] duration-300 ease-out"
              style={{ width: `${((step + 1) / TOTAL_QUESTIONS) * 100}%` }}
            />
          </div>
        </div>
      ) : (
        onClose && (
          <div className="flex justify-end -mt-1 -mr-1.5">
            <button
              type="button"
              onClick={onClose}
              aria-label={t("booking.close")}
              className="inline-flex items-center justify-center w-8 h-8 rounded-md text-[#3a5149] hover:text-[#233d36] hover:bg-white/50"
            >
              <X className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        )
      )}

      {step === 0 && (
        <Question title={t("booking.q1")}>
          <OptionGroup>
            <Option icon={MapPin} title={t("booking.inPerson")} hint={t("booking.inPersonHint")} selected={format === "fizic"} onClick={() => chooseFormat("fizic")} />
            <Option icon={Monitor} title={t("booking.online")} hint={t("booking.onlineHint")} selected={format === "online"} onClick={() => chooseFormat("online")} />
          </OptionGroup>
        </Question>
      )}

      {step === 1 && (
        <Question title={t("booking.q2")}>
          <OptionGroup>
            <Option icon={Users} title={t("booking.group")} hint={t("booking.groupHint")} selected={kind === "grupa"} onClick={() => choose(setKind, "grupa", 2)} />
            <Option icon={User} title={t("booking.individual")} hint={t("booking.individualHint")} selected={kind === "individual"} onClick={() => choose(setKind, "individual", 2)} />
          </OptionGroup>
        </Question>
      )}

      {step === 2 && (
        <Question title={t("booking.qAudience")}>
          <OptionGroup>
            <Option icon={Backpack} title={t("booking.kids")} hint={t("booking.kidsHint")} selected={audience === "copii"} onClick={() => chooseAudience("copii")} />
            <Option icon={Briefcase} title={t("booking.adults")} hint={t("booking.adultsHint")} selected={audience === "adulti"} onClick={() => chooseAudience("adulti")} />
          </OptionGroup>
        </Question>
      )}

      {step === 3 && (
        <Question title={t("booking.q3")} subtitle={t("booking.q3Hint")}>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 sm:gap-3">
            {coaches.map((m) => (
              <CoachCard
                key={m.avatar}
                name={m.name}
                selected={coach === m.avatar}
                onClick={() => choose(setCoach, m.avatar, 4)}
                avatar={<img src={m.avatar} alt="" width={56} height={56} className="w-14 h-14 rounded-full object-cover" />}
              />
            ))}
            <CoachCard
              name={t("booking.noPreference")}
              selected={coach === NO_PREFERENCE}
              onClick={() => choose(setCoach, NO_PREFERENCE, 4)}
              avatar={
                <span className="w-14 h-14 rounded-full bg-[#233d36]/[0.06] flex items-center justify-center">
                  <UserRound className="w-6 h-6 text-[#3a5149]" aria-hidden="true" />
                </span>
              }
            />
          </div>
        </Question>
      )}

      {step === 4 && (
        <Question title={t("booking.qSchedule")} subtitle={t("booking.scheduleHint")}>
          <div className="space-y-6 text-left">
            <fieldset>
              <legend className="text-sm font-medium mb-2.5">{t("booking.days")}</legend>
              <div className="grid grid-cols-7 gap-1.5 sm:gap-2">
                {DAYS.map((d) => (
                  <Toggle
                    key={d}
                    selected={days.includes(d)}
                    onClick={() => toggle(d, setDays)}
                    label={t(`booking.day.${d}`)}
                    className="h-11 sm:h-12 text-[13px] sm:text-sm"
                  >
                    {t(`booking.dayShort.${d}`)}
                  </Toggle>
                ))}
              </div>
            </fieldset>
            <fieldset>
              <legend className="text-sm font-medium mb-2.5">{t("booking.hours")}</legend>
              <div className="grid grid-cols-4 sm:grid-cols-7 gap-1.5 sm:gap-2">
                {SLOTS.map((s) => (
                  <Toggle
                    key={s}
                    selected={slots.includes(s)}
                    onClick={() => toggle(s, setSlots)}
                    label={s.replace("–", ":00 – ") + ":00"}
                    className="h-11 text-[13px] sm:text-sm tabular-nums"
                  >
                    {s}
                  </Toggle>
                ))}
              </div>
            </fieldset>
          </div>
          <PrimaryButton type="button" disabled={days.length === 0 || slots.length === 0} onClick={() => setStep(5)}>
            {t("booking.continue")}
          </PrimaryButton>
        </Question>
      )}

      {step === 5 && (
        <form onSubmit={handleSubmit}>
          <Question title={t("booking.q4")}>
            <div className="space-y-4 text-left">
              <div>
                <label htmlFor="booking-name" className={labelClass}>
                  {t("booking.name")} <span className="text-red-500">*</span>
                </label>
                <input
                  id="booking-name"
                  data-autofocus
                  required
                  autoComplete="name"
                  autoCapitalize="words"
                  enterKeyHint="next"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  onFocus={keepInView}
                  className={inputClass}
                />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-3">
                <div>
                  <label htmlFor="booking-email" className={labelClass}>
                    {t("booking.email")} <span className="text-red-500">*</span>
                  </label>
                  <input
                    id="booking-email"
                    type="email"
                    required
                    autoComplete="email"
                    inputMode="email"
                    autoCapitalize="none"
                    autoCorrect="off"
                    spellCheck={false}
                    enterKeyHint="next"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    onFocus={keepInView}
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
                    inputMode="tel"
                    enterKeyHint="done"
                    pattern="[0-9+()\s.\-]{8,}"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    onFocus={keepInView}
                    className={inputClass}
                  />
                </div>
              </div>
              <input type="text" name="botcheck" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />
              <ConsentCheckbox id="booking-consent" checked={consent} onChange={setConsent} text={t("booking.consent")} linkText={t("booking.privacy")} />
            </div>
          </Question>
          {error && (
            <p role="alert" className="mt-4 px-4 py-3 rounded-lg text-sm bg-red-50 text-red-700 border border-red-200">
              {t("booking.error")}
            </p>
          )}
          <PrimaryButton type="submit" disabled={sending || !consent}>
            {sending ? <SendingLabel>{t("booking.sending")}</SendingLabel> : t("booking.submit")}
          </PrimaryButton>
        </form>
      )}

      {step === DONE && (
        <div className="text-center pt-2 pb-1" aria-live="polite">
          <span className="mx-auto mb-5 w-14 h-14 rounded-full bg-[#233d36] text-[#badad5] flex items-center justify-center shadow-sm">
            <Check className="w-7 h-7" strokeWidth={2.5} aria-hidden="true" />
          </span>
          <h2 id="booking-question" className="text-xl sm:text-2xl font-semibold leading-snug max-w-sm mx-auto">
            {t("booking.thanks")}
          </h2>
          {/* Recap of what was sent */}
          <dl className="mt-7 text-left rounded-xl bg-white/70 ring-1 ring-[#233d36]/10 divide-y divide-[#233d36]/10 text-sm">
            <Recap label={t("booking.recap.format")} value={format === "online" ? t("booking.online") : t("booking.inPerson")} />
            <Recap label={t("booking.recap.kind")} value={kind === "individual" ? t("booking.individual") : t("booking.group")} />
            <Recap label={t("booking.recap.audience")} value={audience === "copii" ? t("booking.kids") : t("booking.adults")} />
            <Recap label={t("booking.recap.coach")} value={coachName ?? t("booking.noPreference")} />
            <Recap label={t("booking.recap.days")} value={dayNames.join(", ")} />
            <Recap label={t("booking.recap.hours")} value={slotNames.join(", ")} />
          </dl>
          <PrimaryButton type="button" data-autofocus onClick={onDone}>
            {doneLabel}
          </PrimaryButton>
        </div>
      )}
    </div>
  );
}

/* ---------- building blocks ---------- */

/**
 * Once the on-screen keyboard has slid up (~300ms), bring the focused field to the
 * middle of what's left of the screen, so it never sits hidden under the keyboard.
 */
function keepInView(e: FocusEvent<HTMLInputElement>) {
  const el = e.currentTarget;
  if (typeof window.matchMedia !== "function" || !window.matchMedia("(pointer: coarse)").matches) return;
  window.setTimeout(() => {
    if (document.activeElement === el) el.scrollIntoView?.({ block: "center", behavior: "smooth" });
  }, 300);
}

function Question({ title, subtitle, children }: { title: string; subtitle?: string; children: ReactNode }) {
  return (
    <div>
      <div className="mb-5 sm:mb-7">
        <h2 id="booking-question" className="text-[20px] sm:text-[26px] leading-tight font-semibold tracking-[-0.01em]">
          {title}
        </h2>
        {subtitle && <p className="mt-1.5 text-sm text-[#3a5149]">{subtitle}</p>}
      </div>
      {children}
    </div>
  );
}

function OptionGroup({ children }: { children: ReactNode }) {
  return <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 sm:gap-3">{children}</div>;
}

/** Radio-card: icon, title, one-line hint, and a check indicator. */
function Option({
  icon: Icon,
  title,
  hint,
  selected,
  onClick,
}: {
  icon: typeof MapPin;
  title: string;
  hint: string;
  selected: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={selected}
      className={`group relative flex items-start gap-3.5 w-full text-left rounded-xl p-4 sm:p-5 transition-all duration-150 touch-manipulation focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#233d36] focus-visible:ring-offset-2 focus-visible:ring-offset-[#B8C5E6] ${
        selected
          ? "bg-white ring-2 ring-[#233d36] shadow-md"
          : "bg-white/80 ring-1 ring-[#233d36]/10 shadow-sm hover:bg-white hover:ring-[#233d36]/30 hover:shadow-md"
      }`}
    >
      <span
        className={`flex-none flex items-center justify-center w-10 h-10 rounded-lg transition-colors duration-150 ${
          selected ? "bg-[#233d36] text-[#badad5]" : "bg-[#233d36]/[0.06] text-[#233d36]"
        }`}
      >
        <Icon className="w-5 h-5" aria-hidden="true" />
      </span>
      <span className="flex-1 min-w-0 pr-6">
        <span className="block text-[15px] sm:text-base font-semibold leading-6">{title}</span>
        <span className="block mt-0.5 text-[13px] leading-5 text-[#3a5149]">{hint}</span>
      </span>
      <span
        aria-hidden="true"
        className={`absolute top-4 right-4 sm:top-5 sm:right-5 flex items-center justify-center w-5 h-5 rounded-full transition-all duration-150 ${
          selected ? "bg-[#233d36] text-[#badad5]" : "ring-1 ring-inset ring-[#233d36]/25 bg-white"
        }`}
      >
        {selected && <Check className="w-3 h-3" strokeWidth={3} />}
      </span>
    </button>
  );
}

function CoachCard({ name, avatar, selected, onClick }: { name: string; avatar: ReactNode; selected: boolean; onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={selected}
      className={`relative flex flex-col items-center gap-2.5 rounded-xl px-2 pt-4 pb-3.5 text-center transition-all duration-150 touch-manipulation focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#233d36] focus-visible:ring-offset-2 focus-visible:ring-offset-[#B8C5E6] ${
        selected
          ? "bg-white ring-2 ring-[#233d36] shadow-md"
          : "bg-white/80 ring-1 ring-[#233d36]/10 shadow-sm hover:bg-white hover:ring-[#233d36]/30 hover:shadow-md"
      }`}
    >
      {avatar}
      <span className="text-[13px] leading-[1.25] font-medium">{name}</span>
      {selected && (
        <span aria-hidden="true" className="absolute top-2 right-2 flex items-center justify-center w-5 h-5 rounded-full bg-[#233d36] text-[#badad5]">
          <Check className="w-3 h-3" strokeWidth={3} />
        </span>
      )}
    </button>
  );
}

function Toggle({
  selected,
  onClick,
  label,
  className = "",
  children,
}: {
  selected: boolean;
  onClick: () => void;
  label: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={selected}
      aria-label={label}
      className={`rounded-lg font-medium transition-all duration-150 touch-manipulation focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#233d36] focus-visible:ring-offset-2 focus-visible:ring-offset-[#B8C5E6] ${
        selected
          ? "bg-[#233d36] text-[#badad5] shadow-sm"
          : "bg-white/80 text-[#233d36] ring-1 ring-[#233d36]/10 hover:bg-white hover:ring-[#233d36]/30"
      } ${className}`}
    >
      {children}
    </button>
  );
}

function PrimaryButton({
  children,
  ...props
}: { children: ReactNode } & React.ButtonHTMLAttributes<HTMLButtonElement> & { "data-autofocus"?: boolean }) {
  return (
    <div className="pt-6 sm:pt-8">
      <button
        {...props}
        className="w-full h-12 inline-flex items-center justify-center gap-2 rounded-lg bg-[#233d36] px-6 text-[15px] font-semibold text-[#badad5] shadow-sm transition-all duration-150 hover:bg-[#1b302a] hover:shadow-md active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#233d36] focus-visible:ring-offset-2 focus-visible:ring-offset-[#B8C5E6] disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:shadow-sm"
      >
        {children}
      </button>
    </div>
  );
}

function Recap({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-baseline justify-between gap-4 px-4 py-2.5">
      <dt className="text-[#3a5149] shrink-0">{label}</dt>
      <dd className="font-medium text-right">{value}</dd>
    </div>
  );
}
