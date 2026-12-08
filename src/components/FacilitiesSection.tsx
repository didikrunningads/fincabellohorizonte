import { CopyContent } from '../data/content';

interface FacilitiesSectionProps {
  copy: CopyContent['facilities'];
}

export function FacilitiesSection({ copy }: FacilitiesSectionProps) {
  return (
    <section
      id="facilities"
      className="scroll-mt-20 bg-[#1C3227] py-20 text-[#F6F5F1] sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-medium tracking-[0.06em] text-[#C8AF82]">
            {copy.kicker}
          </p>
          <h2 className="mt-3 font-display text-3xl font-medium leading-[1.15] text-balance text-[#FCFBF9] sm:text-4xl lg:text-[2.65rem]">
            {copy.heading}
          </h2>
          <p className="mt-4 text-[15px] leading-relaxed tracking-[0.01em] text-[#F6F5F1]/80">
            {copy.intro}
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-10 md:grid-cols-3 md:gap-12">
          {copy.categories.map((category, idx) => (
            <div
              key={category.title}
              className="border-t border-white/20 pt-6"
            >
              <div className="flex items-baseline justify-between gap-4">
                <h3 className="font-display text-2xl font-medium text-[#FCFBF9]">
                  {category.title}
                </h3>
                <span className="font-display text-base tabular-nums text-[#C8AF82]">
                  0{idx + 1}
                </span>
              </div>

              <ul className="mt-5 space-y-3.5 text-sm leading-relaxed tracking-[0.01em] text-[#F6F5F1]/85">
                {category.items.map((item) => (
                  <li
                    key={item}
                    className="border-b border-white/10 pb-3.5 last:border-b-0 last:pb-0"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
