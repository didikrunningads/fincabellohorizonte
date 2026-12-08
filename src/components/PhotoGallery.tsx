import { useState } from 'react';
import { Grid } from 'lucide-react';
import { CopyContent, GALLERY_PHOTOS, Language } from '../data/content';
import { GalleryLightbox, LightboxMode } from './GalleryLightbox';
import { ResilientImage } from './ResilientImage';

interface PhotoGalleryProps {
  copy: CopyContent['gallery'];
  language: Language;
}

export function PhotoGallery({ copy, language }: PhotoGalleryProps) {
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxMode, setLightboxMode] = useState<LightboxMode>('grid');
  const [stageIndex, setStageIndex] = useState(0);

  const featuredPhotos = GALLERY_PHOTOS.slice(0, 6);
  const mosaicPhotos = featuredPhotos.slice(0, 5);

  const openAllMediaGrid = () => {
    setLightboxMode('grid');
    setStageIndex(0);
    setLightboxOpen(true);
  };

  const openPhotoStage = (index: number) => {
    setLightboxMode('stage');
    setStageIndex(index);
    setLightboxOpen(true);
  };

  return (
    <section id="gallery" className="scroll-mt-20 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-[0.06em] text-[#8F754B]">
              {copy.kicker}
            </p>
            <h2 className="mt-3 font-display text-3xl font-medium leading-[1.15] text-balance text-[#171A18] sm:text-4xl lg:text-[2.65rem]">
              {copy.heading}
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-[#525954]">
              {copy.intro}
            </p>
          </div>

          <button
            type="button"
            onClick={openAllMediaGrid}
            className="inline-flex min-h-[42px] cursor-pointer items-center justify-center gap-2 self-start whitespace-nowrap rounded-md border border-[#171A18]/20 bg-[#FCFBF9] px-4 py-2 text-sm font-medium text-[#171A18] transition-colors duration-150 hover:border-[#171A18] hover:bg-[#F0EFE9] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1C3227] sm:self-auto"
          >
            <Grid className="h-4 w-4" aria-hidden="true" />
            <span>{copy.showAllButton}</span>
          </button>
        </div>

        {/* Airbnb-style 5-Photo Editorial Mosaic */}
        <div className="relative mt-10 overflow-hidden rounded-xl border border-[#E2E0D8] bg-[#E2E0D8]">
          <div className="grid grid-cols-2 gap-1.5 md:grid-cols-4 md:grid-rows-2 md:h-[520px]">
            {mosaicPhotos.map((photo, index) => {
              const isLead = index === 0;
              return (
                <button
                  key={photo.id}
                  type="button"
                  onClick={() => openPhotoStage(index)}
                  aria-label={`${photo.title[language]} — ${copy.showAllButton}`}
                  className={`group relative cursor-pointer overflow-hidden bg-[#171A18] text-left focus-visible:z-10 focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#C8AF82] ${
                    isLead
                      ? 'col-span-2 aspect-[16/10] md:row-span-2 md:aspect-auto md:h-full'
                      : 'aspect-[4/3] md:aspect-auto md:h-full'
                  }`}
                >
                  <ResilientImage
                    src={photo.src}
                    alt={photo.alt[language]}
                    fallbackTitle={photo.title[language]}
                    className="h-full w-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]"
                  />
                  <div
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent opacity-0 transition-opacity duration-200 group-hover:opacity-100"
                    aria-hidden="true"
                  />
                  <span className="pointer-events-none absolute bottom-3 left-3.5 right-3.5 translate-y-1 text-xs font-medium text-[#FCFBF9] opacity-0 transition-all duration-200 group-hover:translate-y-0 group-hover:opacity-100">
                    {photo.category[language]} · {photo.title[language]}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Sixth Photo Editorial Caption Bar */}
        <div className="mt-4 flex flex-wrap items-center justify-end gap-3 text-xs text-[#525954]">
          <button
            type="button"
            onClick={() => openPhotoStage(5)}
            className="cursor-pointer font-medium text-[#1C3227] underline underline-offset-4 hover:text-[#14251C]"
          >
            {featuredPhotos[5].title[language]} →
          </button>
        </div>
      </div>

      <GalleryLightbox
        isOpen={lightboxOpen}
        initialMode={lightboxMode}
        initialStageIndex={stageIndex}
        copy={copy}
        language={language}
        onClose={() => setLightboxOpen(false)}
      />
    </section>
  );
}
