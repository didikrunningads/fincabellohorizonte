import { ArrowUpRight } from 'lucide-react';
import { CopyContent, SITE_CONFIG } from '../data/content';

interface CtaSectionProps {
  copy: CopyContent['cta'];
  onOpenAgentModal: () => void;
}

export function CtaSection({ copy, onOpenAgentModal }: CtaSectionProps) {
  return (
    <section
      id="inquire"
      className="scroll-mt-20 border-t border-[#E2E0D8] bg-[#FCFBF9] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-medium tracking-[0.06em] text-[#8F754B]">
            {copy.kicker}
          </p>
          <h2 className="mt-3 font-display text-3xl font-medium leading-[1.15] text-balance text-[#171A18] sm:text-4xl lg:text-[2.65rem]">
            {copy.heading}
          </h2>
          <p className="mt-4 text-[15px] leading-relaxed text-[#525954]">
            {copy.description}
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2">
          {/* Option 1: Want to Rent (Airbnb) */}
          <div className="flex flex-col justify-between rounded-xl border border-[#E2E0D8] bg-[#F6F5F1] p-7 sm:p-9">
            <div>
              <p className="text-xs font-medium tracking-[0.05em] text-[#8F754B]">
                {copy.rentCard.eyebrow}
              </p>
              <h3 className="mt-2.5 font-display text-3xl font-medium text-[#171A18]">
                {copy.rentCard.title}
              </h3>
              <p className="mt-4 text-[15px] leading-relaxed text-[#252B27]">
                {copy.rentCard.copy}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-[#525954]">
                {copy.rentCard.details}
              </p>
            </div>

            <div className="mt-8 pt-6 border-t border-[#E2E0D8]">
              <a
                href={SITE_CONFIG.airbnbUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 whitespace-nowrap rounded-md border border-[#1C3227] bg-transparent px-6 py-3 text-sm font-semibold text-[#1C3227] transition-colors duration-150 hover:bg-[#1C3227] hover:text-[#FCFBF9] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1C3227] sm:w-auto"
              >
                <span>{copy.rentCard.button}</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Option 2: Connect with a Property Agent (Opens Popup Form) */}
          <div className="flex flex-col justify-between rounded-xl border border-[#1C3227] bg-[#1C3227] p-7 text-[#FCFBF9] sm:p-9">
            <div>
              <p className="text-xs font-medium tracking-[0.05em] text-[#C8AF82]">
                {copy.buyCard.eyebrow}
              </p>
              <h3 className="mt-2.5 font-display text-3xl font-medium text-[#FCFBF9]">
                {copy.buyCard.title}
              </h3>
              <p className="mt-4 text-[15px] leading-relaxed tracking-[0.01em] text-[#F6F5F1]/90">
                {copy.buyCard.copy}
              </p>
              <p className="mt-3 text-sm leading-relaxed tracking-[0.01em] text-[#F6F5F1]/75">
                {copy.buyCard.details}
              </p>
            </div>

            <div className="mt-8 border-t border-white/15 pt-6">
              <button
                type="button"
                onClick={onOpenAgentModal}
                className="inline-flex min-h-[46px] w-full cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-md bg-[#FCFBF9] px-6 py-3 text-sm font-semibold text-[#171A18] transition-colors duration-150 hover:bg-[#EAE7DF] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C8AF82] sm:w-auto"
              >
                <span>{copy.buyCard.button}</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
