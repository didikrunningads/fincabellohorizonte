import { useState } from 'react';
import { Mountain } from 'lucide-react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
}

export function ResilientImage({
  src,
  alt,
  className = '',
  fallbackTitle,
}: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#1C3227] via-[#263F33] to-[#171A18] p-6 text-center text-[#F6F5F1] ${className}`}
      >
        <Mountain className="mb-3 h-7 w-7 text-[#C8AF82]" aria-hidden="true" />
        <span className="font-display text-lg tracking-wide">
          {fallbackTitle || 'Finca Bello Horizonte'}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
