interface AnimatedLogoProps {
  compact?: boolean;
}

export function AnimatedLogo({ compact = false }: AnimatedLogoProps) {
  if (compact) {
    return (
      <svg
        width="28"
        height="22"
        viewBox="0 0 64 46"
        fill="none"
        aria-hidden="true"
        className="shrink-0"
      >
        <path
          d="M4 36L21 12L33 28L43 15L60 36"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M18 36H46"
          stroke="#C8AF82"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
        <path
          d="M12 42H52"
          stroke="#C8AF82"
          strokeWidth="1.2"
          strokeLinecap="round"
          opacity="0.7"
        />
      </svg>
    );
  }

  return (
    <div
      className="flex flex-col items-center select-none"
      data-testid="animated-hero-logo"
    >
      <svg
        width="96"
        height="64"
        viewBox="0 0 120 80"
        fill="none"
        role="img"
        aria-label="Finca Bello Horizonte emblem"
        className="mb-3 text-[#FCFBF9]"
      >
        {/* Outer architectural valley ridges */}
        <path
          d="M10 60L42 18L64 46L82 24L110 60"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="fve-draw-ridge"
        />
        {/* Glass pavilion horizon line */}
        <path
          d="M34 60H86"
          stroke="#C8AF82"
          strokeWidth="1.8"
          strokeLinecap="round"
          className="fve-draw-horizon"
        />
        {/* Hidden valley terrace foundation */}
        <path
          d="M22 69H98"
          stroke="#C8AF82"
          strokeWidth="1.2"
          strokeLinecap="round"
          opacity="0.72"
          className="fve-draw-terrace"
        />
      </svg>

      <div className="fve-logo-wordmark text-center">
        <p className="font-display text-2xl tracking-[0.14em] text-[#FCFBF9] sm:text-3xl">
          Finca Bello Horizonte
        </p>
      </div>
    </div>
  );
}
