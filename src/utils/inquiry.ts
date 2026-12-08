import { Language } from '../data/content';

export interface AgentInquiryFormData {
  fullName: string;
  email: string;
  countryCode: string;
  phone: string;
  country: string;
}

export interface AgentInquiryErrors {
  fullName?: string;
  email?: string;
  phone?: string;
  country?: string;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function normalizePhoneDigits(raw: string): string {
  return raw.replace(/\D/g, '');
}

export function formatFullPhone(countryCode: string, phone: string): string {
  const cleanCode = countryCode.trim().startsWith('+')
    ? countryCode.trim()
    : `+${countryCode.trim().replace(/\D/g, '')}`;
  const cleanPhone = phone.trim().replace(/\s+/g, ' ');
  return `${cleanCode} ${cleanPhone}`.trim();
}

export function validateAgentInquiry(
  data: AgentInquiryFormData,
  errorMessages: {
    fullName: string;
    email: string;
    phone: string;
    country: string;
  }
): { valid: boolean; errors: AgentInquiryErrors } {
  const errors: AgentInquiryErrors = {};

  if (data.fullName.trim().length < 2) {
    errors.fullName = errorMessages.fullName;
  }

  if (!EMAIL_PATTERN.test(data.email.trim())) {
    errors.email = errorMessages.email;
  }

  const digits = normalizePhoneDigits(data.phone);
  if (digits.length < 7 || digits.length > 15) {
    errors.phone = errorMessages.phone;
  }

  if (data.country.trim().length < 2) {
    errors.country = errorMessages.country;
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

export function formatInquiryPlainText(
  data: AgentInquiryFormData,
  lang: Language
): string {
  const fullPhone = formatFullPhone(data.countryCode, data.phone);
  if (lang === 'es') {
    return [
      'Consulta de Venta Privada — Finca Bello Horizonte',
      '--------------------------------------------------',
      `Nombre completo: ${data.fullName.trim()}`,
      `Correo electrónico: ${data.email.trim()}`,
      `Teléfono: ${fullPhone}`,
      `País: ${data.country.trim()}`,
      '',
      'Por favor compartir el dossier de la propiedad y disponibilidad para una visita privada.',
    ].join('\n');
  }

  return [
    'Private Sale Inquiry — Finca Bello Horizonte',
    '--------------------------------------------------',
    `Full Name: ${data.fullName.trim()}`,
    `Email: ${data.email.trim()}`,
    `Phone: ${fullPhone}`,
    `Country: ${data.country.trim()}`,
    '',
    'Please share the estate dossier, pricing details, and private viewing availability.',
  ].join('\n');
}

export function buildAgentMailtoUrl(
  data: AgentInquiryFormData,
  recipientEmail: string,
  lang: Language
): string {
  const subject =
    lang === 'es'
      ? `Consulta de Compra — Finca Bello Horizonte (${data.fullName.trim()})`
      : `Property Inquiry — Finca Bello Horizonte (${data.fullName.trim()})`;
  const body = formatInquiryPlainText(data, lang);
  return `mailto:${encodeURIComponent(recipientEmail)}?subject=${encodeURIComponent(
    subject
  )}&body=${encodeURIComponent(body)}`;
}

export function buildWhatsAppUrl(target: string, message: string): string {
  const trimmed = target.trim();
  const identifier =
    trimmed.startsWith('@') || /[a-zA-Z]/.test(trimmed)
      ? trimmed.replace(/^@+/, '').replace(/[^a-zA-Z0-9._-]/g, '')
      : normalizePhoneDigits(trimmed);
  return `https://wa.me/${identifier}?text=${encodeURIComponent(message)}`;
}

export function wrapGalleryIndex(current: number, delta: number, total: number): number {
  if (total <= 0) return 0;
  return ((current + delta) % total + total) % total;
}

export function buildVimeoBackgroundEmbedUrl(videoId: string): string {
  const cleanId = videoId.replace(/\D/g, '');
  const params = new URLSearchParams({
    background: '1',
    autoplay: '1',
    loop: '1',
    muted: '1',
    autopause: '0',
    controls: '0',
    playsinline: '1',
    title: '0',
    byline: '0',
    portrait: '0',
    badge: '0',
    dnt: '1',
    api: '1',
  });
  return `https://player.vimeo.com/video/${cleanId}?${params.toString()}`;
}

export function parseVimeoPlayerEvent(raw: unknown): string | null {
  try {
    const parsed = typeof raw === 'string' ? JSON.parse(raw) : raw;
    if (
      parsed &&
      typeof parsed === 'object' &&
      'event' in parsed &&
      typeof (parsed as { event?: unknown }).event === 'string'
    ) {
      return (parsed as { event: string }).event;
    }
    return null;
  } catch {
    return null;
  }
}

export function buildVimeoPlayerEmbedUrl(
  videoId: string,
  options?: { autoplay?: boolean }
): string {
  const cleanId = videoId.replace(/\D/g, '');
  const params = new URLSearchParams({
    title: '0',
    byline: '0',
    portrait: '0',
    badge: '0',
    autopause: '0',
    dnt: '1',
    playsinline: '1',
  });
  if (options?.autoplay) {
    params.set('autoplay', '1');
  }
  return `https://player.vimeo.com/video/${cleanId}?${params.toString()}`;
}

export function formatVideoDuration(totalSeconds: number): string {
  const safe = Math.max(0, Math.floor(totalSeconds));
  const minutes = Math.floor(safe / 60);
  const seconds = safe % 60;
  return `${minutes}:${String(seconds).padStart(2, '0')}`;
}

export function getAirbnbGridSpan(index: number): 'full' | 'half' {
  return index % 3 === 0 ? 'full' : 'half';
}

