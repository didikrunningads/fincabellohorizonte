import { CopyContent, GALLERY_PHOTOS, Language } from '../data/content';
import { ResilientImage } from './ResilientImage';

interface FeaturesSectionProps {
  copy: CopyContent['features'];
  language: Language;
}

export function FeaturesSection({ copy, language }: FeaturesSectionProps) {
  const livingPhoto = GALLERY_PHOTOS[1];

  return (
    <section
      id="features"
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
            {copy.intro}
          </p>
        </div>

        {/* Asymmetric Editorial Showcase: Feature Image + Numbered Architectural List */}
        <div className="mt-12 grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <div className="h-full overflow-hidden rounded-lg border border-[#E2E0D8]">
              <ResilientImage
                src={livingPhoto.src}
                alt={livingPhoto.alt[language]}
                fallbackTitle={livingPhoto.title[language]}
                className="aspect-[4/3] w-full object-cover lg:aspect-auto lg:h-full"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-x-10 gap-y-8 sm:grid-cols-2 lg:col-span-7">
            {copy.items.map((item) => (
              <article
                key={item.number}
                className="flex flex-col justify-between border-t border-[#E2E0D8] pt-6"
              >
                <div>
                  <span className="font-display text-xl tabular-nums text-[#8F754B]">
                    {item.number}
                  </span>
                  <h3 className="mt-2 font-display text-2xl font-medium leading-snug text-[#171A18]">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-sm font-medium leading-relaxed text-[#252B27]">
                    {item.summary}
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-[#525954]">
                    {item.detail}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
