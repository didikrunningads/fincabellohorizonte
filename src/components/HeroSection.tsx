import { useEffect, useRef, useState } from 'react';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { CopyContent, Language, SITE_CONFIG } from '../data/content';
import {
  buildVimeoBackgroundEmbedUrl,
  parseVimeoPlayerEvent,
} from '../utils/inquiry';
import { ResilientImage } from './ResilientImage';

interface HeroSectionProps {
  language: Language;
  copy: CopyContent['hero'];
  onOpenAgentModal: () => void;
}

export function HeroSection({
  language,
  copy,
  onOpenAgentModal,
}: HeroSectionProps) {
  const [vimeoPlaying, setVimeoPlaying] = useState(false);
  const iframeRef = useRef<HTMLIFrameElement | null>(null);
  const vimeoEmbedUrl = buildVimeoBackgroundEmbedUrl(SITE_CONFIG.heroVimeoId);

  useEffect(() => {
    const handleMessage = (event: MessageEvent) => {
      if (event.origin !== 'https://player.vimeo.com') return;
      const vimeoEvent = parseVimeoPlayerEvent(event.data);
      if (!vimeoEvent) return;

      if (vimeoEvent === 'ready') {
        const target = iframeRef.current?.contentWindow;
        if (target) {
          target.postMessage(
            JSON.stringify({ method: 'addEventListener', value: 'play' }),
            'https://player.vimeo.com'
          );
          target.postMessage(
            JSON.stringify({ method: 'addEventListener', value: 'playing' }),
            'https://player.vimeo.com'
          );
          target.postMessage(
            JSON.stringify({ method: 'addEventListener', value: 'timeupdate' }),
            'https://player.vimeo.com'
          );
          target.postMessage(
            JSON.stringify({ method: 'setVolume', value: 0 }),
            'https://player.vimeo.com'
          );
          target.postMessage(
            JSON.stringify({ method: 'play' }),
            'https://player.vimeo.com'
          );
        }
      } else if (
        vimeoEvent === 'play' ||
        vimeoEvent === 'playing' ||
        vimeoEvent === 'timeupdate'
      ) {
        setVimeoPlaying(true);
      }
    };

    window.addEventListener('message', handleMessage);
    return () => window.removeEventListener('message', handleMessage);
  }, []);

  return (
    <section
      id="top"
      className="relative flex min-h-[92vh] w-full flex-col justify-between overflow-hidden bg-[#171A18] pt-24 pb-10 text-[#FCFBF9] sm:pt-28 sm:pb-12"
    >
      {/* Background Media Layer: Embedded Vimeo Video (Full-Bleed Cover) */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        {/* Seamless estate backdrop shown until Vimeo confirms live video playback */}
        <ResilientImage
          src={SITE_CONFIG.heroPosterSrc}
          alt={
            language === 'es'
              ? 'Finca Bello Horizonte casa campestre contemporánea en las montañas de Antioquia al atardecer'
              : 'Finca Bello Horizonte contemporary mountain estate in Antioquia at golden hour'
          }
          className="hero-ken-burns h-full w-full object-cover object-center"
        />

        {/* Vimeo Background Player scaled to cover every viewport aspect ratio */}
        <iframe
          ref={iframeRef}
          src={vimeoEmbedUrl}
          title="Finca Bello Horizonte Hero Background Video"
          allow="autoplay; fullscreen; picture-in-picture; encrypted-media"
          referrerPolicy="strict-origin-when-cross-origin"
          tabIndex={-1}
          aria-hidden="true"
          className={`pointer-events-none absolute top-1/2 left-1/2 h-[max(102%,57.5vw)] w-[max(102%,181vh)] min-h-full min-w-full -translate-x-1/2 -translate-y-1/2 border-0 transition-opacity duration-700 ${
            vimeoPlaying ? 'opacity-100' : 'opacity-0'
          }`}
        />

        {/* Explicit 40% dark overlay + measured vertical readability scrim */}
        <div className="absolute inset-0 bg-black/40" aria-hidden="true" />
        <div
          className="absolute inset-0 bg-gradient-to-b from-black/35 via-black/15 to-black/55"
          aria-hidden="true"
        />
      </div>

      {/* Main Centered Hero Content */}
      <div className="relative z-10 mx-auto my-auto flex w-full max-w-4xl flex-col items-center px-5 text-center sm:px-8">
        {/* Headline & Sub-headline */}
        <h1 className="max-w-3xl font-display text-[clamp(2.35rem,5vw,4.15rem)] font-medium leading-[1.08] tracking-[-0.01em] text-balance text-[#FCFBF9]">
          {copy.headline}
        </h1>

        <p className="mt-5 max-w-2xl text-base leading-relaxed tracking-[0.01em] text-[#FCFBF9]/90 sm:text-lg">
          {copy.subheadline}
        </p>

        {/* Hero Dual CTA Actions */}
        <div className="mt-9 flex flex-col items-center justify-center gap-3.5 sm:flex-row">
          <a
            href={SITE_CONFIG.airbnbUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 whitespace-nowrap rounded-md bg-[#FCFBF9] px-7 py-3 text-sm font-semibold text-[#171A18] transition-colors duration-150 hover:bg-[#EAE7DF] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C8AF82] sm:w-auto"
          >
            <span>{copy.primaryCta}</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>

          <button
            type="button"
            onClick={onOpenAgentModal}
            className="inline-flex min-h-[46px] w-full cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-md border border-white/55 bg-black/25 px-7 py-3 text-sm font-medium text-[#FCFBF9] backdrop-blur-xs transition-colors duration-150 hover:border-white hover:bg-black/45 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C8AF82] sm:w-auto"
          >
            <span>{copy.secondaryCta}</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Bottom Location Metadata & Scroll Anchor */}
      <div className="relative z-10 mx-auto mt-10 flex w-full max-w-7xl flex-col items-center justify-between gap-4 px-5 text-xs tracking-[0.04em] text-[#FCFBF9]/80 sm:flex-row sm:px-8">
        <p>{copy.locationLine}</p>
        <a
          href="#about"
          className="inline-flex items-center gap-2 whitespace-nowrap text-[#FCFBF9]/90 transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C8AF82]"
        >
          <span>{copy.scrollHint}</span>
          <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
        </a>
      </div>
    </section>
  );
}
