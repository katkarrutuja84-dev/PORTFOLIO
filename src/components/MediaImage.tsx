import { useState } from 'react';
import { ImageOff } from 'lucide-react';

interface MediaImageProps {
  src: string;
  alt: string;
  className?: string;
  objectPosition?: string;
  loading?: 'eager' | 'lazy';
  fallbackLabel?: string;
}

export function MediaImage({
  src,
  alt,
  className = '',
  objectPosition = 'center center',
  loading = 'lazy',
  fallbackLabel,
}: MediaImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError || !src) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#17171a] via-[#101012] to-[#060607] text-[#a1a1aa] ${className}`}
        role="img"
        aria-label={alt}
      >
        <ImageOff className="h-8 w-8 stroke-[1.25] text-[#ff5500]/70" />
        <span className="mt-3 px-4 text-center text-xs tracking-wide text-[#a1a1aa]">
          {fallbackLabel || alt}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      referrerPolicy="no-referrer"
      style={{ objectPosition }}
      onError={() => setHasError(true)}
      className={`object-cover ${className}`}
    />
  );
}
