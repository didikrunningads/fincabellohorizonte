import { FormEvent, useEffect, useRef, useState } from 'react';
import { AlertCircle, CheckCircle2, Copy, Mail, X } from 'lucide-react';
import {
  COUNTRY_DIAL_CODES,
  CopyContent,
  Language,
  SITE_CONFIG,
} from '../data/content';
import {
  AgentInquiryErrors,
  AgentInquiryFormData,
  buildAgentMailtoUrl,
  formatFullPhone,
  formatInquiryPlainText,
  validateAgentInquiry,
} from '../utils/inquiry';

interface PropertyAgentModalProps {
  isOpen: boolean;
  onClose: () => void;
  language: Language;
  copy: CopyContent['modal'];
}

const INITIAL_FORM: AgentInquiryFormData = {
  fullName: '',
  email: '',
  countryCode: '+57',
  phone: '',
  country: '',
};

const DEFAULT_DIAL_KEY = '+57|Colombia';

export function PropertyAgentModal({
  isOpen,
  onClose,
  language,
  copy,
}: PropertyAgentModalProps) {
  const [formData, setFormData] = useState<AgentInquiryFormData>(INITIAL_FORM);
  const [selectedDialKey, setSelectedDialKey] = useState<string>(DEFAULT_DIAL_KEY);
  const [errors, setErrors] = useState<AgentInquiryErrors>({});
  const [submittedMailto, setSubmittedMailto] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const nameInputRef = useRef<HTMLInputElement | null>(null);
  const hiddenMailtoRef = useRef<HTMLAnchorElement | null>(null);

  useEffect(() => {
    if (!isOpen) return;

    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);

    const timer = window.setTimeout(() => {
      nameInputRef.current?.focus();
    }, 40);

    return () => {
      window.clearTimeout(timer);
      document.body.style.overflow = originalOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleDialCodeSelect = (dialKey: string) => {
    setSelectedDialKey(dialKey);
    const matched = COUNTRY_DIAL_CODES.find(
      (c) => `${c.code}|${c.country}` === dialKey
    );
    if (!matched) return;

    setFormData((prev) => ({
      ...prev,
      countryCode: matched.code,
      country: prev.country.trim() === '' ? matched.country : prev.country,
    }));
  };

  const handleFieldChange = (
    field: keyof AgentInquiryFormData,
    value: string
  ) => {
    setFormData((prev) => ({ ...prev, [field]: value }));

    if (field !== 'countryCode' && errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validation = validateAgentInquiry(formData, copy.errors);
    if (!validation.valid) {
      setErrors(validation.errors);
      return;
    }

    const mailtoUrl = buildAgentMailtoUrl(
      formData,
      SITE_CONFIG.agentEmail,
      language
    );
    setErrors({});
    setSubmittedMailto(mailtoUrl);
    setCopied(false);

    // Trigger native email client without window.open
    window.setTimeout(() => {
      hiddenMailtoRef.current?.click();
    }, 0);
  };

  const handleCopySummary = async () => {
    const summaryText = formatInquiryPlainText(formData, language);
    try {
      await navigator.clipboard.writeText(summaryText);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  };

  const handleResetToEdit = () => {
    setSubmittedMailto(null);
    setCopied(false);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/65 p-4 backdrop-blur-xs sm:p-6"
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          onClose();
        }
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="agent-modal-title"
        data-testid="property-agent-modal"
        className="relative my-auto w-full max-w-lg rounded-xl border border-[#E2E0D8] bg-[#FCFBF9] p-6 text-[#171A18] shadow-xl sm:p-8"
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <h2
              id="agent-modal-title"
              className="font-display text-3xl font-medium leading-tight text-[#171A18]"
            >
              {submittedMailto ? copy.successTitle : copy.title}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#525954]">
              {submittedMailto ? copy.successBody : copy.subtitle}
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label={copy.closeLabel}
            className="inline-flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-md text-[#525954] transition-colors hover:bg-[#F0EFE9] hover:text-[#171A18] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1C3227]"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        {/* Hidden anchor used to launch the default email client safely */}
        {submittedMailto && (
          <a
            ref={hiddenMailtoRef}
            href={submittedMailto}
            className="sr-only"
            tabIndex={-1}
          >
            {copy.openEmailButton}
          </a>
        )}

        {submittedMailto ? (
          <div className="mt-6 space-y-5" data-testid="agent-inquiry-confirmation">
            <div className="rounded-lg border border-[#1C3227]/20 bg-[#F6F5F1] p-4">
              <div className="flex items-center gap-2 text-sm font-semibold text-[#1C3227]">
                <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{SITE_CONFIG.agentEmail}</span>
              </div>

              <dl className="mt-4 space-y-2 border-t border-[#E2E0D8] pt-3.5 text-sm">
                <div className="flex justify-between gap-4">
                  <dt className="text-[#525954]">{copy.fullNameLabel}</dt>
                  <dd className="font-medium text-[#171A18]">{formData.fullName.trim()}</dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-[#525954]">{copy.emailLabel}</dt>
                  <dd className="font-medium text-[#171A18]">{formData.email.trim()}</dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-[#525954]">{copy.phoneLabel}</dt>
                  <dd className="font-medium tabular-nums text-[#171A18]">
                    {formatFullPhone(formData.countryCode, formData.phone)}
                  </dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-[#525954]">{copy.countryLabel}</dt>
                  <dd className="font-medium text-[#171A18]">{formData.country.trim()}</dd>
                </div>
              </dl>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row">
              <a
                href={submittedMailto}
                className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-md bg-[#1C3227] px-5 py-2.5 text-sm font-semibold text-[#FCFBF9] transition-colors hover:bg-[#14251C] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1C3227]"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                <span>{copy.openEmailButton}</span>
              </a>

              <button
                type="button"
                onClick={handleCopySummary}
                className="inline-flex min-h-[44px] cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-md border border-[#E2E0D8] bg-white px-4 py-2.5 text-sm font-medium text-[#171A18] transition-colors hover:bg-[#F6F5F1] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1C3227]"
              >
                <Copy className="h-4 w-4" aria-hidden="true" />
                <span>{copied ? copy.copiedLabel : copy.copySummaryButton}</span>
              </button>
            </div>

            <div className="flex items-center justify-between border-t border-[#E2E0D8] pt-4 text-xs">
              <button
                type="button"
                onClick={handleResetToEdit}
                className="cursor-pointer font-medium text-[#1C3227] underline underline-offset-4 hover:text-[#14251C]"
              >
                {copy.sendAnotherButton}
              </button>
              <button
                type="button"
                onClick={onClose}
                className="cursor-pointer font-medium text-[#525954] hover:text-[#171A18]"
              >
                {copy.cancelButton}
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
            {/* Full Name */}
            <div>
              <label
                htmlFor="agent-full-name"
                className="block text-sm font-medium text-[#171A18]"
              >
                {copy.fullNameLabel}
              </label>
              <input
                ref={nameInputRef}
                id="agent-full-name"
                name="fullName"
                type="text"
                autoComplete="name"
                required
                value={formData.fullName}
                onChange={(e) => handleFieldChange('fullName', e.target.value)}
                placeholder={copy.fullNamePlaceholder}
                aria-invalid={Boolean(errors.fullName)}
                aria-describedby={errors.fullName ? 'error-full-name' : undefined}
                className={`mt-1.5 w-full rounded-md border bg-white px-3.5 py-2.5 text-sm text-[#171A18] placeholder:text-[#8E9490] focus:outline-none focus:ring-2 focus:ring-[#1C3227]/30 ${
                  errors.fullName
                    ? 'border-[#B42318] focus:border-[#B42318]'
                    : 'border-[#D5D2C8] focus:border-[#1C3227]'
                }`}
              />
              {errors.fullName && (
                <p
                  id="error-full-name"
                  role="alert"
                  className="mt-1.5 flex items-center gap-1.5 text-xs text-[#B42318]"
                >
                  <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>{errors.fullName}</span>
                </p>
              )}
            </div>

            {/* Email */}
            <div>
              <label
                htmlFor="agent-email"
                className="block text-sm font-medium text-[#171A18]"
              >
                {copy.emailLabel}
              </label>
              <input
                id="agent-email"
                name="email"
                type="email"
                autoComplete="email"
                required
                value={formData.email}
                onChange={(e) => handleFieldChange('email', e.target.value)}
                placeholder={copy.emailPlaceholder}
                aria-invalid={Boolean(errors.email)}
                aria-describedby={errors.email ? 'error-email' : undefined}
                className={`mt-1.5 w-full rounded-md border bg-white px-3.5 py-2.5 text-sm text-[#171A18] placeholder:text-[#8E9490] focus:outline-none focus:ring-2 focus:ring-[#1C3227]/30 ${
                  errors.email
                    ? 'border-[#B42318] focus:border-[#B42318]'
                    : 'border-[#D5D2C8] focus:border-[#1C3227]'
                }`}
              />
              {errors.email && (
                <p
                  id="error-email"
                  role="alert"
                  className="mt-1.5 flex items-center gap-1.5 text-xs text-[#B42318]"
                >
                  <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>{errors.email}</span>
                </p>
              )}
            </div>

            {/* Phone Number with Country Code */}
            <div>
              <label
                htmlFor="agent-phone"
                className="block text-sm font-medium text-[#171A18]"
              >
                {copy.phoneLabel}
              </label>
              <div className="mt-1.5 flex gap-2">
                <select
                  id="agent-country-code"
                  name="countryCode"
                  aria-label={copy.countryCodeLabel}
                  value={selectedDialKey}
                  onChange={(e) => handleDialCodeSelect(e.target.value)}
                  className="w-40 shrink-0 truncate rounded-md border border-[#D5D2C8] bg-white px-2.5 py-2.5 text-sm tabular-nums text-[#171A18] focus:border-[#1C3227] focus:outline-none focus:ring-2 focus:ring-[#1C3227]/30 sm:w-48"
                >
                  {COUNTRY_DIAL_CODES.map((opt) => {
                    const key = `${opt.code}|${opt.country}`;
                    return (
                      <option key={key} value={key}>
                        {opt.label}
                      </option>
                    );
                  })}
                </select>

                <input
                  id="agent-phone"
                  name="phone"
                  type="tel"
                  autoComplete="tel-national"
                  required
                  value={formData.phone}
                  onChange={(e) => handleFieldChange('phone', e.target.value)}
                  placeholder={copy.phonePlaceholder}
                  aria-invalid={Boolean(errors.phone)}
                  aria-describedby={errors.phone ? 'error-phone' : undefined}
                  className={`min-w-0 flex-1 rounded-md border bg-white px-3.5 py-2.5 text-sm tabular-nums text-[#171A18] placeholder:text-[#8E9490] focus:outline-none focus:ring-2 focus:ring-[#1C3227]/30 ${
                    errors.phone
                      ? 'border-[#B42318] focus:border-[#B42318]'
                      : 'border-[#D5D2C8] focus:border-[#1C3227]'
                  }`}
                />
              </div>
              {errors.phone && (
                <p
                  id="error-phone"
                  role="alert"
                  className="mt-1.5 flex items-center gap-1.5 text-xs text-[#B42318]"
                >
                  <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>{errors.phone}</span>
                </p>
              )}
            </div>

            {/* Country */}
            <div>
              <label
                htmlFor="agent-country"
                className="block text-sm font-medium text-[#171A18]"
              >
                {copy.countryLabel}
              </label>
              <input
                id="agent-country"
                name="country"
                type="text"
                autoComplete="country-name"
                required
                value={formData.country}
                onChange={(e) => handleFieldChange('country', e.target.value)}
                placeholder={copy.countryPlaceholder}
                aria-invalid={Boolean(errors.country)}
                aria-describedby={errors.country ? 'error-country' : undefined}
                className={`mt-1.5 w-full rounded-md border bg-white px-3.5 py-2.5 text-sm text-[#171A18] placeholder:text-[#8E9490] focus:outline-none focus:ring-2 focus:ring-[#1C3227]/30 ${
                  errors.country
                    ? 'border-[#B42318] focus:border-[#B42318]'
                    : 'border-[#D5D2C8] focus:border-[#1C3227]'
                }`}
              />
              {errors.country && (
                <p
                  id="error-country"
                  role="alert"
                  className="mt-1.5 flex items-center gap-1.5 text-xs text-[#B42318]"
                >
                  <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>{errors.country}</span>
                </p>
              )}
            </div>

            <p className="pt-1 text-xs leading-relaxed text-[#525954]">
              {copy.recipientNote}{' '}
              <span className="font-medium text-[#171A18]">
                {SITE_CONFIG.agentEmail}
              </span>
              .
            </p>

            <div className="flex flex-col-reverse gap-3 border-t border-[#E2E0D8] pt-5 sm:flex-row sm:justify-end">
              <button
                type="button"
                onClick={onClose}
                className="min-h-[44px] cursor-pointer whitespace-nowrap rounded-md border border-[#E2E0D8] bg-white px-5 py-2.5 text-sm font-medium text-[#525954] transition-colors hover:bg-[#F6F5F1] hover:text-[#171A18]"
              >
                {copy.cancelButton}
              </button>
              <button
                type="submit"
                className="inline-flex min-h-[44px] cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-md bg-[#1C3227] px-6 py-2.5 text-sm font-semibold text-[#FCFBF9] transition-colors hover:bg-[#14251C] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1C3227]"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                <span>{copy.submitButton}</span>
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
