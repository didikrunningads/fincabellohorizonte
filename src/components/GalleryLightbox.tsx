import { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ChevronLeft,
  ChevronRight,
  Film,
  Image as ImageIcon,
  Maximize2,
  Play,
  X,
} from 'lucide-react';
import {
  CopyContent,
  GALLERY_PHOTOS,
  GALLERY_VIDEOS,
  GalleryPhoto,
  GalleryVideo,
  Language,
  SITE_CONFIG,
} from '../data/content';
import {
  buildVimeoPlayerEmbedUrl,
  formatVideoDuration,
  getAirbnbGridSpan,
  wrapGalleryIndex,
} from '../utils/inquiry';
import { ResilientImage } from './ResilientImage';

export type LightboxMode = 'grid' | 'stage';
type MediaFilterTab = 'all' | 'photos' | 'videos';

type StageMediaItem =
  | { kind: 'photo'; photo: GalleryPhoto; photoNumber: number }
  | { kind: 'video'; video: GalleryVideo; videoNumber: number };

const STAGE_ITEMS: StageMediaItem[] = [
  ...GALLERY_PHOTOS.map((photo, idx): StageMediaItem => ({
    kind: 'photo',
    photo,
    photoNumber: idx + 1,
  })),
  ...GALLERY_VIDEOS.map((video, idx): StageMediaItem => ({
    kind: 'video',
    video,
    videoNumber: idx + 1,
  })),
];

interface GalleryLightboxProps {
  isOpen: boolean;
  initialMode: LightboxMode;
  initialStageIndex: number;
  copy: CopyContent['gallery'];
  language: Language;
  onClose: () => void;
}

export function GalleryLightbox({
  isOpen,
  initialMode,
  initialStageIndex,
  copy,
  language,
  onClose,
}: GalleryLightboxProps) {
  const [mode, setMode] = useState<LightboxMode>(initialMode);
  const [activeTab, setActiveTab] = useState<MediaFilterTab>('all');
  const [stageIndex, setStageIndex] = useState<number>(initialStageIndex);
  const [playingVideoId, setPlayingVideoId] = useState<string | null>(null);

  const totalItems = STAGE_ITEMS.length;
  const totalPhotos = GALLERY_PHOTOS.length;
  const totalVideos = GALLERY_VIDEOS.length;

  useEffect(() => {
    if (!isOpen) return;
    setMode(initialMode);
    setStageIndex(initialStageIndex);
    setPlayingVideoId(null);
    if (initialMode === 'grid') {
      setActiveTab('all');
    }
  }, [isOpen, initialMode, initialStageIndex]);

  useEffect(() => {
    if (!isOpen) return;

    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      } else if (mode === 'stage' && event.key === 'ArrowRight') {
        setStageIndex((prev) => wrapGalleryIndex(prev, 1, totalItems));
      } else if (mode === 'stage' && event.key === 'ArrowLeft') {
        setStageIndex((prev) => wrapGalleryIndex(prev, -1, totalItems));
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, mode, totalItems, onClose]);

  if (!isOpen) return null;

  const openPhotoInStage = (photoIndex: number) => {
    setPlayingVideoId(null);
    setStageIndex(photoIndex);
    setMode('stage');
  };

  const openVideoInStage = (videoIndex: number) => {
    setPlayingVideoId(null);
    setStageIndex(totalPhotos + videoIndex);
    setMode('stage');
  };

  const activeStageItem = STAGE_ITEMS[stageIndex] ?? STAGE_ITEMS[0];

  /* -------------------------------------------------------------------------- */
  /* MODE 1: Dark Full-Screen Single-Item Lightbox Stage                        */
  /* -------------------------------------------------------------------------- */
  if (mode === 'stage') {
    const isPhoto = activeStageItem.kind === 'photo';
    const stageTitle = isPhoto
      ? activeStageItem.photo.title[language]
      : activeStageItem.video.title[language];
    const stageCaption = isPhoto
      ? activeStageItem.photo.caption[language]
      : activeStageItem.video.caption[language];
    const stageCategory = isPhoto
      ? activeStageItem.photo.category[language]
      : `Vimeo · ${formatVideoDuration(activeStageItem.video.durationSeconds)}`;

    return (
      <div
        role="dialog"
        aria-modal="true"
        aria-label={stageTitle}
        data-testid="gallery-lightbox-stage"
        className="fixed inset-0 z-50 flex flex-col bg-[#111312]/97 text-[#FCFBF9] backdrop-blur-sm"
      >
        {/* Top Bar */}
        <div className="flex items-center justify-between gap-3 border-b border-white/10 px-4 py-3.5 sm:px-8">
          <button
            type="button"
            onClick={() => setMode('grid')}
            className="inline-flex min-h-[40px] cursor-pointer items-center gap-2 rounded-md border border-white/20 px-3 py-1.5 text-sm font-medium text-[#FCFBF9] transition-colors hover:border-white/50 hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C8AF82]"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>{copy.backToGrid}</span>
          </button>

          <div className="hidden items-center gap-2.5 text-sm text-[#FCFBF9]/85 sm:flex">
            <span className="tabular-nums font-medium text-[#FCFBF9]">
              {stageIndex + 1} / {totalItems}
            </span>
            <span aria-hidden="true" className="text-white/30">
              ·
            </span>
            <span className="text-[#C8AF82]">{stageCategory}</span>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label={copy.closeLightbox}
            className="inline-flex min-h-[40px] cursor-pointer items-center gap-2 rounded-md border border-white/20 px-3.5 py-1.5 text-sm font-medium text-[#FCFBF9] transition-colors hover:border-white/50 hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C8AF82]"
          >
            <X className="h-4 w-4" aria-hidden="true" />
            <span>{language === 'es' ? 'Cerrar' : 'Close'}</span>
          </button>
        </div>

        {/* Center Media Stage */}
        <div className="relative flex flex-1 items-center justify-center overflow-hidden px-4 py-6 sm:px-16">
          <button
            type="button"
            onClick={() =>
              setStageIndex(wrapGalleryIndex(stageIndex, -1, totalItems))
            }
            aria-label={copy.prevPhoto}
            className="absolute left-3 z-10 inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-white/25 bg-black/55 text-white transition-colors hover:border-white/70 hover:bg-black/80 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C8AF82] sm:left-6 sm:h-12 sm:w-12"
          >
            <ChevronLeft className="h-5 w-5" aria-hidden="true" />
          </button>

          <figure className="flex max-h-full w-full max-w-5xl flex-col items-center">
            {isPhoto ? (
              activeStageItem.photo.src ? (
                <div className="overflow-hidden rounded-lg border border-white/15 bg-black">
                  <ResilientImage
                    src={activeStageItem.photo.src}
                    alt={activeStageItem.photo.alt[language]}
                    fallbackTitle={activeStageItem.photo.title[language]}
                    className="max-h-[64vh] w-auto max-w-full object-contain sm:max-h-[68vh]"
                  />
                </div>
              ) : (
                <div className="flex aspect-[16/10] w-full max-w-3xl flex-col items-center justify-center rounded-lg border border-white/15 bg-[#1B1F1D] px-6 text-center">
                  <ImageIcon
                    className="h-9 w-9 text-[#C8AF82]/80"
                    strokeWidth={1.5}
                    aria-hidden="true"
                  />
                  <p className="mt-4 text-xs font-medium tracking-[0.08em] text-[#C8AF82]">
                    {String(activeStageItem.photoNumber).padStart(2, '0')} / {totalPhotos} ·{' '}
                    {activeStageItem.photo.category[language]}
                  </p>
                  <p className="mt-2 font-display text-2xl font-medium text-[#FCFBF9] sm:text-3xl">
                    {activeStageItem.photo.title[language]}
                  </p>
                  <p className="mt-2 text-xs text-[#FCFBF9]/60">
                    {copy.photoSlotReady}
                  </p>
                </div>
              )
            ) : (
              <div className="aspect-video w-full max-w-4xl overflow-hidden rounded-lg border border-white/15 bg-black shadow-2xl">
                <iframe
                  key={activeStageItem.video.vimeoId}
                  src={buildVimeoPlayerEmbedUrl(activeStageItem.video.vimeoId, {
                    autoplay: true,
                  })}
                  title={activeStageItem.video.title[language]}
                  allow="autoplay; fullscreen; picture-in-picture; clipboard-write; encrypted-media"
                  referrerPolicy="strict-origin-when-cross-origin"
                  className="h-full w-full border-0"
                />
              </div>
            )}

            <figcaption className="mt-4 max-w-2xl text-center">
              <p className="font-display text-2xl font-medium text-[#FCFBF9]">
                {stageTitle}
              </p>
              <p className="mt-1.5 text-sm leading-relaxed text-[#FCFBF9]/75">
                {stageCaption}
              </p>
            </figcaption>
          </figure>

          <button
            type="button"
            onClick={() =>
              setStageIndex(wrapGalleryIndex(stageIndex, 1, totalItems))
            }
            aria-label={copy.nextPhoto}
            className="absolute right-3 z-10 inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-white/25 bg-black/55 text-white transition-colors hover:border-white/70 hover:bg-black/80 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C8AF82] sm:right-6 sm:h-12 sm:w-12"
          >
            <ChevronRight className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>
      </div>
    );
  }

  /* -------------------------------------------------------------------------- */
  /* MODE 2: Airbnb-Style Full-Screen Scrollable Photo & Video Tour Grid        */
  /* -------------------------------------------------------------------------- */
  const showPhotos = activeTab === 'all' || activeTab === 'photos';
  const showVideos = activeTab === 'all' || activeTab === 'videos';

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`${SITE_CONFIG.propertyName} — ${copy.showAllButton}`}
      data-testid="gallery-lightbox"
      className="fixed inset-0 z-50 flex flex-col bg-[#FCFBF9] text-[#171A18]"
    >
      {/* Airbnb-Style Sticky Modal Header */}
      <div className="sticky top-0 z-20 border-b border-[#E2E0D8] bg-[#FCFBF9]/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-5 py-3.5 sm:px-8">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={onClose}
              aria-label={copy.closeLightbox}
              className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[#E2E0D8] bg-white text-[#171A18] transition-colors hover:border-[#171A18] hover:bg-[#F6F5F1] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1C3227]"
            >
              <ChevronLeft className="h-4 w-4" aria-hidden="true" />
            </button>
            <div>
              <p className="font-display text-lg font-medium leading-tight text-[#171A18] sm:text-xl">
                {SITE_CONFIG.propertyName}
              </p>
              <p className="text-xs text-[#525954]">
                {totalPhotos} {copy.photosTab.toLowerCase()} · {totalVideos}{' '}
                {copy.videosTab.toLowerCase()}
              </p>
            </div>
          </div>

          {/* Filter Tabs */}
          <div
            role="tablist"
            aria-label={copy.showAllButton}
            className="flex items-center gap-1 rounded-md border border-[#E2E0D8] bg-[#F6F5F1] p-1"
          >
            {(
              [
                { id: 'all', label: `${copy.allTab} (${totalItems})` },
                { id: 'photos', label: `${copy.photosTab} (${totalPhotos})` },
                { id: 'videos', label: `${copy.videosTab} (${totalVideos})` },
              ] as const
            ).map((tab) => {
              const selected = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => {
                    setActiveTab(tab.id);
                    setPlayingVideoId(null);
                  }}
                  className={`cursor-pointer rounded px-3 py-1.5 text-xs font-medium whitespace-nowrap transition-colors sm:text-sm ${
                    selected
                      ? 'bg-[#1C3227] text-[#FCFBF9]'
                      : 'text-[#525954] hover:text-[#171A18]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label={copy.closeLightbox}
            className="hidden min-h-[38px] cursor-pointer items-center gap-1.5 rounded-md border border-[#E2E0D8] bg-white px-3.5 py-1.5 text-sm font-medium text-[#171A18] transition-colors hover:border-[#171A18] hover:bg-[#F6F5F1] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1C3227] sm:inline-flex"
          >
            <X className="h-4 w-4" aria-hidden="true" />
            <span>{language === 'es' ? 'Cerrar' : 'Close'}</span>
          </button>
        </div>
      </div>

      {/* Scrollable Airbnb Editorial Media Body */}
      <div className="flex-1 overflow-y-auto">
        <div className="mx-auto max-w-5xl space-y-14 px-5 py-8 sm:px-8 sm:py-12">
          {/* VIDEOS SECTION (7 Vimeo Embeds) */}
          {showVideos && (
            <section aria-labelledby="lightbox-videos-heading" data-testid="lightbox-videos-section">
              <div className="flex flex-wrap items-end justify-between gap-3 border-b border-[#E2E0D8] pb-4">
                <div>
                  <p className="inline-flex items-center gap-1.5 text-xs font-medium tracking-[0.06em] text-[#8F754B]">
                    <Film className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Vimeo · {totalVideos}</span>
                  </p>
                  <h3
                    id="lightbox-videos-heading"
                    className="mt-1.5 font-display text-2xl font-medium text-[#171A18] sm:text-3xl"
                  >
                    {copy.videosSectionHeading}
                  </h3>
                  <p className="mt-1 text-sm text-[#525954]">
                    {copy.videosSectionSubheading}
                  </p>
                </div>
              </div>

              <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
                {GALLERY_VIDEOS.map((video, idx) => {
                  const isLeadVideo = idx === 0;
                  const isPlaying = playingVideoId === video.id;

                  return (
                    <article
                      key={video.id}
                      data-testid="lightbox-video-card"
                      className={`overflow-hidden rounded-xl border border-[#E2E0D8] bg-[#171A18] ${
                        isLeadVideo ? 'sm:col-span-2' : ''
                      }`}
                    >
                      <div className="relative aspect-video w-full overflow-hidden bg-[#111312]">
                        {isPlaying ? (
                          <iframe
                            src={buildVimeoPlayerEmbedUrl(video.vimeoId, {
                              autoplay: true,
                            })}
                            title={video.title[language]}
                            allow="autoplay; fullscreen; picture-in-picture; clipboard-write; encrypted-media"
                            referrerPolicy="strict-origin-when-cross-origin"
                            className="h-full w-full border-0"
                          />
                        ) : (
                          <button
                            type="button"
                            onClick={() => setPlayingVideoId(video.id)}
                            aria-label={`${copy.playVideo}: ${video.title[language]}`}
                            className="group relative flex h-full w-full cursor-pointer items-center justify-center overflow-hidden bg-[#1C231F] text-left focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#C8AF82]"
                          >
                            <img
                              src={video.thumbnailUrl}
                              alt={video.title[language]}
                              loading="lazy"
                              className="absolute inset-0 h-full w-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]"
                            />
                            <div
                              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/65 via-black/20 to-black/15"
                              aria-hidden="true"
                            />
                            <span className="relative z-10 inline-flex h-14 w-14 items-center justify-center rounded-full border border-white/70 bg-black/55 text-[#FCFBF9] shadow-lg backdrop-blur-xs transition-transform duration-150 group-hover:scale-105 group-hover:bg-[#1C3227]/90">
                              <Play
                                className="ml-0.5 h-6 w-6 fill-current"
                                aria-hidden="true"
                              />
                            </span>
                            <span className="pointer-events-none absolute right-3 bottom-3 z-10 rounded bg-black/75 px-2 py-0.5 text-xs font-medium tabular-nums text-[#FCFBF9]">
                              {formatVideoDuration(video.durationSeconds)}
                            </span>
                          </button>
                        )}
                      </div>

                      <div className="flex items-center justify-between gap-3 bg-[#FCFBF9] px-4 py-3 text-[#171A18]">
                        <div className="min-w-0">
                          <p className="truncate text-sm font-medium text-[#171A18]">
                            {video.title[language]}
                          </p>
                          <p className="truncate text-xs text-[#525954]">
                            {video.caption[language]}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => openVideoInStage(idx)}
                          aria-label={`${copy.expandMedia}: ${video.title[language]}`}
                          className="inline-flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-md border border-[#E2E0D8] text-[#525954] transition-colors hover:border-[#171A18] hover:text-[#171A18] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1C3227]"
                        >
                          <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                      </div>
                    </article>
                  );
                })}
              </div>
            </section>
          )}

          {/* PHOTOS SECTION (30 Photos in Airbnb 1-Full + 2-Half Editorial Rhythm) */}
          {showPhotos && (
            <section aria-labelledby="lightbox-photos-heading" data-testid="lightbox-photos-section">
              <div className="flex flex-wrap items-end justify-between gap-3 border-b border-[#E2E0D8] pb-4">
                <div>
                  <p className="inline-flex items-center gap-1.5 text-xs font-medium tracking-[0.06em] text-[#8F754B]">
                    <ImageIcon className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{totalPhotos} {copy.photosTab}</span>
                  </p>
                  <h3
                    id="lightbox-photos-heading"
                    className="mt-1.5 font-display text-2xl font-medium text-[#171A18] sm:text-3xl"
                  >
                    {copy.photosSectionHeading}
                  </h3>
                  <p className="mt-1 text-sm text-[#525954]">
                    {copy.photosSectionSubheading}
                  </p>
                </div>
              </div>

              <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {GALLERY_PHOTOS.map((photo, idx) => {
                  const span = getAirbnbGridSpan(idx);
                  const num = String(idx + 1).padStart(2, '0');
                  const hasImage = Boolean(photo.src);

                  return (
                    <button
                      key={photo.id}
                      type="button"
                      data-testid="lightbox-photo-card"
                      onClick={() => openPhotoInStage(idx)}
                      aria-label={`${num} ${copy.photoOf} ${totalPhotos}: ${photo.title[language]}`}
                      className={`group relative cursor-pointer overflow-hidden rounded-xl border border-[#E2E0D8] text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1C3227] ${
                        span === 'full'
                          ? 'sm:col-span-2 aspect-[16/10]'
                          : 'aspect-[4/3]'
                      } ${hasImage ? 'bg-[#171A18]' : 'bg-[#F3F1EC]'}`}
                    >
                      {hasImage ? (
                        <>
                          <ResilientImage
                            src={photo.src}
                            alt={photo.alt[language]}
                            fallbackTitle={photo.title[language]}
                            className="h-full w-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.02]"
                          />
                          <div
                            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-transparent opacity-80 transition-opacity duration-200 group-hover:opacity-100"
                            aria-hidden="true"
                          />
                          <div className="pointer-events-none absolute right-4 bottom-3.5 left-4 flex items-end justify-between gap-3 text-[#FCFBF9]">
                            <div>
                              <p className="text-[11px] font-medium tracking-[0.06em] text-[#C8AF82]">
                                {photo.category[language]}
                              </p>
                              <p className="text-sm font-medium">
                                {photo.title[language]}
                              </p>
                            </div>
                            <span className="shrink-0 text-xs tabular-nums text-[#FCFBF9]/80">
                              {num} / {totalPhotos}
                            </span>
                          </div>
                        </>
                      ) : (
                        <div className="flex h-full w-full flex-col justify-between p-5 transition-colors duration-150 group-hover:bg-[#EAE7DF]">
                          <div className="flex items-center justify-between text-xs text-[#8F754B]">
                            <span className="font-medium tracking-[0.05em]">
                              {photo.category[language]}
                            </span>
                            <span className="tabular-nums text-[#525954]">
                              {num} / {totalPhotos}
                            </span>
                          </div>

                          <div className="my-auto flex flex-col items-center py-4 text-center">
                            <svg
                              viewBox="0 0 64 28"
                              width="44"
                              height="20"
                              fill="none"
                              aria-hidden="true"
                              className="text-[#8F754B]/55"
                            >
                              <path
                                d="M3 24L18 9L29 19L42 6L61 24"
                                stroke="currentColor"
                                strokeWidth="1.6"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                              />
                              <path
                                d="M2 24H62"
                                stroke="currentColor"
                                strokeWidth="1.2"
                                strokeOpacity="0.4"
                              />
                            </svg>
                            <p className="mt-3 font-display text-lg font-medium text-[#171A18] sm:text-xl">
                              {photo.title[language]}
                            </p>
                            <p className="mt-1 text-xs text-[#525954]">
                              {copy.photoSlotReady}
                            </p>
                          </div>

                          <div className="text-[11px] text-[#525954]/80">
                            {SITE_CONFIG.propertyName}
                          </div>
                        </div>
                      )}
                    </button>
                  );
                })}
              </div>
            </section>
          )}
        </div>
      </div>
    </div>
  );
}
