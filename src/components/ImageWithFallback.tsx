import {memo, useState} from 'react';
import {Compass} from 'lucide-react';

const OPTIMIZED_AISTUDIO_IDS = new Set([
  'image_04b2da6b',
  'image_09ad9f00',
  'image_13275600',
  'image_1af77ec9',
  'image_2ecff079',
  'image_35fea014',
  'image_3799734c',
  'image_3df2abea',
  'image_3f73bb51',
  'image_4d24f8c6',
  'image_5b2e142b',
  'image_6fb1dcf5',
  'image_9609bdc2',
  'image_a6d39247',
  'image_b3ead86b',
  'image_db8f1dd2',
  'image_e7077a6b',
]);

const OPTIMIZED_SHELL_MAP: Record<string, string> = {
  '/src/assets/images/before_bare_living_1796402054245.jpg': '/assets/opt/before_bare_living.webp',
  '/src/assets/images/before_bare_kitchen_1796402055085.jpg': '/assets/opt/before_bare_kitchen.webp',
};

function getWebPSource(src: string): {srcSet: string} | null {
  if (OPTIMIZED_SHELL_MAP[src]) {
    return {srcSet: OPTIMIZED_SHELL_MAP[src]};
  }

  const match = src.match(/^\/assets\/aistudio\/([a-z0-9_]+)\.png$/);
  if (match && OPTIMIZED_AISTUDIO_IDS.has(match[1])) {
    const id = match[1];
    return {
      srcSet: `/assets/aistudio/opt/${id}-800.webp 800w, /assets/aistudio/opt/${id}.webp 1360w`,
    };
  }

  return null;
}

interface ImageWithFallbackProps {
  src: string;
  alt: string;
  className?: string;
  loading?: 'eager' | 'lazy';
  decoding?: 'sync' | 'async' | 'auto';
  fetchPriority?: 'high' | 'low' | 'auto';
  sizes?: string;
  fallbackTitle?: string;
  draggable?: boolean;
}

export const ImageWithFallback = memo(function ImageWithFallback({
  src,
  alt,
  className = '',
  loading = 'lazy',
  decoding = 'async',
  fetchPriority = 'auto',
  sizes = '(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw',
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

  const webp = getWebPSource(src);

  if (webp) {
    return (
      <picture className="contents">
        <source type="image/webp" srcSet={webp.srcSet} sizes={sizes} />
        <img
          src={src}
          alt={alt}
          loading={loading}
          decoding={decoding}
          fetchPriority={fetchPriority}
          draggable={draggable}
          referrerPolicy="no-referrer"
          onError={() => setHasError(true)}
          className={className}
        />
      </picture>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      decoding={decoding}
      fetchPriority={fetchPriority}
      draggable={draggable}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
});
