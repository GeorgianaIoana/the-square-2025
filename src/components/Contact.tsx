import React, { useMemo, useState } from "react";
import { Mail, Phone, MapPin } from "lucide-react";
import { useNavigate } from "react-router-dom";
import ContactMap from "./ContactMap";
import type { ContactSubmission } from "../types/contact";
import { useLanguage } from "../contexts/LanguageContext";
import { WEB3FORMS_ACCESS_KEY, WEB3FORMS_ENDPOINT } from "../utils/web3forms";
import { inputClass, labelClass, submitButtonClass } from "./ui/formStyles";
import { ConsentCheckbox, SendingLabel } from "./ui/FormParts";

const STORAGE_KEY = "contactFormDraft";

const initialFormState: ContactSubmission = {
  name: "",
  phone: "",
  email: "",
  message: "",
};

const readDraft = (): ContactSubmission | null => {
  if (typeof window === "undefined") return null;
  const rawValue = window.sessionStorage.getItem(STORAGE_KEY);
  if (!rawValue) return null;
  try {
    const parsed = JSON.parse(rawValue) as Partial<ContactSubmission>;
    return {
      name: parsed.name ?? "",
      phone: parsed.phone ?? "",
      email: parsed.email ?? "",
      message: parsed.message ?? "",
    };
  } catch (error) {
    console.warn("Failed to read contact draft", error);
    window.sessionStorage.removeItem(STORAGE_KEY);
    return null;
  }
};

const persistDraft = (draft: ContactSubmission) => {
  if (typeof window === "undefined") return;
  try {
    window.sessionStorage.setItem(STORAGE_KEY, JSON.stringify(draft));
  } catch (error) {
    console.warn("Failed to persist contact draft", error);
  }
};

const clearDraft = () => {
  if (typeof window === "undefined") return;
  window.sessionStorage.removeItem(STORAGE_KEY);
};

export default function ContactSection() {
  const { t } = useLanguage();
  const [formValues, setFormValues] = useState<ContactSubmission>(
    () => readDraft() ?? initialFormState
  );
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [consentChecked, setConsentChecked] = useState(false);
  const navigate = useNavigate();

  const memoizedMap = useMemo(() => <ContactMap />, []);

  const handleChange = (
    event:
      | import("react").ChangeEvent<HTMLInputElement>
      | import("react").ChangeEvent<HTMLTextAreaElement>
  ) => {
    const { name, value } = event.target;
    setFormValues((prev) => {
      const sanitizedValue =
        name === "phone" ? value.replace(/\D/g, "") : value;
      const next = { ...prev, [name]: sanitizedValue };
      persistDraft(next);
      return next;
    });
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (isSubmitting) return;

    // Validate consent checkbox
    if (!consentChecked) {
      setStatusMessage(t('contact.consentRequired'));
      return;
    }

    setIsSubmitting(true);
    setStatusMessage(t('contact.submitting'));

    const submission: ContactSubmission = {
      name: formValues.name.trim(),
      phone: formValues.phone.trim(),
      email: formValues.email.trim(),
      message: formValues.message.trim(),
    };

    const formData = new FormData();
    formData.append("access_key", WEB3FORMS_ACCESS_KEY);
    formData.append("name", submission.name);
    formData.append("phone", submission.phone);
    formData.append("email", submission.email);
    formData.append("message", submission.message);
    formData.append("from_name", submission.name);
    formData.append("subject", `Mesaj nou de la ${submission.name} - THE SQUARE Contact Form`);
    formData.append("consent", "true");
    formData.append("botcheck", "");

    try {
      const response = await fetch(WEB3FORMS_ENDPOINT, {
        method: "POST",
        body: formData,
      });

      const data = await response.json();

      if (response.ok && data.success) {
        setStatusMessage(t('contact.success'));

        if (typeof window !== "undefined") {
          window.sessionStorage.setItem(
            "lastContactSubmission",
            JSON.stringify(submission)
          );
        }

        setTimeout(() => {
          clearDraft();
          setFormValues(initialFormState);
          setConsentChecked(false);
          navigate("/thank-you", { state: { submission } });
        }, 1500);
      } else {
        console.error("API Error:", data);
        setStatusMessage(data.message || t('contact.error'));
      }
    } catch (error) {
      console.error("Network error:", error);
      setStatusMessage(t('contact.error'));
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section
      className="bg-[#001a00] border-t border-[#233d36] py-20 px-4"
      id="contact"
    >
      <div className="container mx-auto">
        <h2 className="font-archivo tracking-[0.1em] text-2xl sm:text-3xl font-bold text-center text-[#a6b6e0] mb-16">
          {t('contact.title')}
        </h2>

        {/* Columns stretch to the same height so the map lines up with the bottom of the form. */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-stretch">
          <div className="flex flex-col gap-8">
            <div>
              <h3 className="text-xl font-semibold mb-4 text-[#a6b6e0] font-archivo tracking-[0.1em] ">
                {t('contact.subtitle')}
              </h3>
              <div className="space-y-4 text-sm sm:text-base">
                <p className="flex items-center text-[#a6b6e0] font-archivo tracking-[0.1em] ">
                  <Mail className="w-5 h-5 mr-2" />
                  contact@thesquarechessclub.com
                </p>
                <p className="flex items-center text-[#a6b6e0] font-archivo tracking-[0.1em] ">
                  <Phone className="w-5 h-5 mr-2" />
                  0742898793
                </p>
                <p className="flex items-center text-[#a6b6e0] font-archivo tracking-[0.1em] ">
                  <MapPin className="w-5 h-5 mr-2" />
                  Str. Corbeni 34, Sector 2, București
                </p>
              </div>
            </div>

            <div className="flex-1 flex flex-col">{memoizedMap}</div>
          </div>

          <div className="w-full max-w-lg lg:max-w-xl bg-[#a6b6e0] rounded-xl shadow-xl px-4 sm:px-6 lg:px-10 py-6 sm:py-8 lg:py-16 mx-auto">
            <form className="space-y-4 sm:space-y-6" onSubmit={handleSubmit}>
              {/* Honeypot field for spam protection - hidden from users */}
              <input
                type="text"
                name="botcheck"
                className="hidden"
                style={{ display: 'none' }}
                tabIndex={-1}
                autoComplete="off"
              />

              <div className="text-center mb-6">
                <h4 className="text-xl sm:text-2xl font-semibold text-[#233d36] font-archivo tracking-[0.1em]">
                  {t('contact.formTitle')}
                </h4>
              </div>

              <div>
                <label
                  htmlFor="name"
                  className={labelClass}
                >
                  {t('contact.name')} <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  name="name"
                  id="name"
                  value={formValues.name}
                  onChange={handleChange}
                  required
                  maxLength={100}
                  placeholder={t('contact.name')}
                  className={inputClass}
                />
              </div>

              <div>
                <label
                  htmlFor="phone"
                  className={labelClass}
                >
                  {t('contact.phone')} <span className="text-red-500">*</span>
                </label>
                <input
                  type="tel"
                  name="phone"
                  id="phone"
                  pattern="^[0-9]*$"
                  value={formValues.phone}
                  onChange={handleChange}
                  required
                  maxLength={15}
                  placeholder={t('contact.phone')}
                  inputMode="numeric"
                  className={inputClass}
                />
              </div>

              <div>
                <label
                  htmlFor="email"
                  className={labelClass}
                >
                  {t('contact.email')} <span className="text-red-500">*</span>
                </label>
                <input
                  type="email"
                  name="email"
                  id="email"
                  value={formValues.email}
                  onChange={handleChange}
                  required
                  maxLength={254}
                  placeholder={t('contact.email')}
                  className={inputClass}
                />
              </div>

              <div>
                <label
                  htmlFor="message"
                  className={labelClass}
                >
                  {t('contact.message')}
                </label>
                <textarea
                  name="message"
                  id="message"
                  rows={4}
                  value={formValues.message}
                  onChange={handleChange}
                  maxLength={2000}
                  placeholder={t('contact.message')}
                  className={`${inputClass} resize-y min-h-[100px]`}
                ></textarea>
              </div>

              <ConsentCheckbox
                id="consent"
                checked={consentChecked}
                onChange={setConsentChecked}
                text={t('contact.consent')}
                linkText={t('contact.consentLink')}
              />

              <div className="text-center pt-2 sm:pt-4 sm:pb-0 pb-6">
                <button
                  type="submit"
                  disabled={isSubmitting || !consentChecked}
                  className={submitButtonClass}
                >
                  {isSubmitting ? (
                    <SendingLabel>{t('contact.submitting')}</SendingLabel>
                  ) : (
                    t('contact.submit')
                  )}
                </button>
                {statusMessage && (
                  <div
                    className={`mt-6 px-4 py-3 rounded-lg text-sm font-medium flex items-center justify-center gap-2 animate-fade-in ${
                      statusMessage.includes('✅')
                        ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                        : statusMessage.includes('❌')
                        ? 'bg-red-50 text-red-700 border border-red-200'
                        : 'bg-[#233d36]/10 text-[#233d36] border border-[#233d36]/20'
                    }`}
                    aria-live="polite"
                    role="status"
                  >
                    {statusMessage.replace(/[✅❌]\s*/g, '')}
                  </div>
                )}
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
