import { CopyContent, GALLERY_PHOTOS, Language } from '../data/content';
import { ResilientImage } from './ResilientImage';

interface AboutSectionProps {
  copy: CopyContent['about'];
  language: Language;
}

export function AboutSection({ copy, language }: AboutSectionProps) {
  const groundsPhoto = GALLERY_PHOTOS[5];

  return (
    <section id="about" className="scroll-mt-20 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid grid-cols-1 items-stretch gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Editorial Narrative Column */}
          <div className="flex flex-col justify-center lg:col-span-6">
            <p className="text-xs font-medium tracking-[0.06em] text-[#8F754B]">
              {copy.kicker}
            </p>
            <h2 className="mt-3 font-display text-3xl font-medium leading-[1.15] text-balance text-[#171A18] sm:text-4xl lg:text-[2.75rem]">
              {copy.heading}
            </h2>

            <p className="mt-6 text-lg leading-relaxed text-[#252B27]">
              {copy.lead}
            </p>
            <p className="mt-4 max-w-[65ch] text-[15px] leading-[1.75] text-[#525954]">
              {copy.body}
            </p>
          </div>

          {/* Architectural Estate Framing */}
          <div className="lg:col-span-6">
            <div className="h-full overflow-hidden rounded-lg border border-[#E2E0D8] bg-[#FCFBF9]">
              <ResilientImage
                src={groundsPhoto.src}
                alt={groundsPhoto.alt[language]}
                fallbackTitle={groundsPhoto.title[language]}
                className="aspect-[16/10] w-full object-cover lg:aspect-auto lg:h-full"
              />
            </div>
          </div>
        </div>

        {/* Full-Width 4-Column Architectural Specification Strip */}
        <div className="mt-14 grid grid-cols-2 border-t border-b border-[#E2E0D8] py-8 sm:grid-cols-4 sm:gap-8">
          {copy.facts.map((fact) => (
            <div key={fact.label} className="py-2 pr-4 sm:py-0">
              <p className="font-display text-3xl font-medium tabular-nums text-[#1C3227] sm:text-4xl">
                {fact.value}
              </p>
              <p className="mt-1.5 text-xs leading-snug text-[#525954] sm:text-sm">
                {fact.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
