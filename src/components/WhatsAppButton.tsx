import { CopyContent, SITE_CONFIG } from '../data/content';
import { buildWhatsAppUrl } from '../utils/inquiry';

interface WhatsAppButtonProps {
  copy: CopyContent['whatsapp'];
}

export function WhatsAppButton({ copy }: WhatsAppButtonProps) {
  const whatsappUrl = buildWhatsAppUrl(
    SITE_CONFIG.whatsappNumber,
    copy.prefillMessage
  );

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={copy.ariaLabel}
      title={copy.tooltip}
      className="group fixed right-5 bottom-5 z-40 inline-flex h-13 w-13 items-center justify-center rounded-full bg-[#1E7E46] text-white shadow-lg transition-transform duration-150 hover:scale-105 hover:bg-[#176638] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1C3227] sm:right-6 sm:bottom-6 sm:h-14 sm:w-14"
    >
      <svg
        viewBox="0 0 32 32"
        width="26"
        height="26"
        fill="currentColor"
        aria-hidden="true"
      >
        <path d="M16.01 3.2C8.94 3.2 3.2 8.94 3.2 16c0 2.26.59 4.46 1.71 6.4L3.1 29l6.79-1.78A12.74 12.74 0 0 0 16.01 28.8c7.06 0 12.8-5.74 12.8-12.8S23.07 3.2 16.01 3.2zm0 23.43c-1.91 0-3.79-.52-5.43-1.49l-.39-.23-4.03 1.06 1.08-3.93-.25-.4a10.56 10.56 0 0 1-1.63-5.64c0-5.87 4.78-10.65 10.65-10.65 2.84 0 5.52 1.11 7.53 3.12a10.58 10.58 0 0 1 3.11 7.53c0 5.87-4.78 10.63-10.64 10.63zm5.84-7.97c-.32-.16-1.89-.93-2.18-1.04-.29-.11-.51-.16-.72.16-.21.32-.83 1.04-1.02 1.25-.19.21-.37.24-.69.08-.32-.16-1.35-.5-2.58-1.59-.95-.85-1.6-1.9-1.78-2.22-.19-.32-.02-.49.14-.65.14-.14.32-.37.48-.56.16-.19.21-.32.32-.53.11-.21.05-.4-.03-.56-.08-.16-.72-1.74-.99-2.38-.26-.62-.52-.54-.72-.55h-.61c-.21 0-.56.08-.85.4-.29.32-1.12 1.1-1.12 2.67s1.15 3.1 1.31 3.31c.16.21 2.26 3.45 5.47 4.84.76.33 1.36.53 1.82.68.77.24 1.47.21 2.02.13.62-.09 1.89-.77 2.16-1.52.27-.75.27-1.39.19-1.52-.08-.13-.29-.21-.61-.37z" />
      </svg>
    </a>
  );
}
