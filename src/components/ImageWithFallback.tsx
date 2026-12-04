import {useState} from 'react';
import {Compass} from 'lucide-react';

interface ImageWithFallbackProps {
  src: string;
  alt: string;
  className?: string;
  loading?: 'eager' | 'lazy';
  fallbackTitle?: string;
  draggable?: boolean;
}

export function ImageWithFallback({
  src,
  alt,
  className = '',
  loading = 'lazy',
  fallbackTitle,
  draggable = false,
}: ImageWithFallbackProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#EFE9DF] via-[#E5DDD0] to-[#D7CCB9] p-6 text-center text-[#171513] ${className}`}
      >
        <Compass className="mb-3 h-7 w-7 text-[#9E7B42]" strokeWidth={1.25} />
        <p className="font-editorial text-lg font-medium tracking-wide">
          {fallbackTitle || alt}
        </p>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      draggable={draggable}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
