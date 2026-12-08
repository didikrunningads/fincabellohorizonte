import { CopyContent, SITE_CONFIG } from '../data/content';
import { AnimatedLogo } from './AnimatedLogo';

interface FooterProps {
  copy: CopyContent['footer'];
  navCopy: CopyContent['nav'];
  onOpenAgentModal: () => void;
}

export function Footer({ copy, navCopy, onOpenAgentModal }: FooterProps) {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-[#E2E0D8] bg-[#F6F5F1] py-14 text-[#171A18]">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-10 md:flex-row md:items-start">
          <div className="max-w-sm">
            <a
              href="#top"
              className="inline-flex items-center gap-2.5 text-[#171A18]"
            >
              <AnimatedLogo compact />
              <span className="font-display text-2xl font-medium">
                {SITE_CONFIG.propertyName}
              </span>
            </a>
            <p className="mt-3 text-sm leading-relaxed text-[#525954]">
              {copy.tagline}
            </p>
            <p className="mt-1.5 text-xs text-[#8F754B]">
              {copy.location} · {SITE_CONFIG.coordinates}
            </p>
          </div>

          <div className="flex flex-wrap gap-x-12 gap-y-6 text-sm">
            <nav aria-label="Footer navigation" className="flex flex-col gap-2.5">
              <a href="#about" className="text-[#525954] hover:text-[#171A18]">
                {navCopy.about}
              </a>
              <a href="#features" className="text-[#525954] hover:text-[#171A18]">
                {navCopy.features}
              </a>
              <a href="#facilities" className="text-[#525954] hover:text-[#171A18]">
                {navCopy.facilities}
              </a>
              <a href="#gallery" className="text-[#525954] hover:text-[#171A18]">
                {navCopy.gallery}
              </a>
            </nav>

            <div className="flex flex-col items-start gap-2.5">
              <a
                href={SITE_CONFIG.airbnbUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-[#1C3227] hover:underline underline-offset-4"
              >
                {copy.rentalOption}
              </a>
              <button
                type="button"
                onClick={onOpenAgentModal}
                className="cursor-pointer font-medium text-[#1C3227] hover:underline underline-offset-4"
              >
                {copy.salesOption}
              </button>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-[#E2E0D8] pt-6 text-xs text-[#525954] sm:flex-row sm:items-center">
          <p>
            © {year} {copy.rights}
          </p>

          <div className="flex items-center gap-5">
            <a
              href={SITE_CONFIG.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Finca Bello Horizonte on Instagram"
              className="inline-flex min-h-[40px] items-center gap-2 text-xs font-medium text-[#525954] transition-colors hover:text-[#1C3227] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1C3227]"
            >
              <svg
                viewBox="0 0 24 24"
                width="16"
                height="16"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <rect x="2.5" y="2.5" width="19" height="19" rx="5" />
                <circle cx="12" cy="12" r="4.2" />
                <circle cx="17.4" cy="6.6" r="1" fill="currentColor" stroke="none" />
              </svg>
              <span>Instagram</span>
            </a>

            <a
              href={SITE_CONFIG.facebookUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Finca Bello Horizonte on Facebook"
              className="inline-flex min-h-[40px] items-center gap-2 text-xs font-medium text-[#525954] transition-colors hover:text-[#1C3227] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1C3227]"
            >
              <svg
                viewBox="0 0 24 24"
                width="16"
                height="16"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
              </svg>
              <span>Facebook</span>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
