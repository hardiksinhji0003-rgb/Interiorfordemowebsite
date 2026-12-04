import {memo, useEffect, useRef, useState, type CSSProperties, type ReactNode} from 'react';

export type RevealVariant = 'fade-up' | 'fade-left' | 'fade-right' | 'zoom-in';

interface ScrollRevealProps {
  children: ReactNode;
  variant?: RevealVariant;
  delay?: number;
  duration?: number;
  className?: string;
  as?: 'div' | 'article';
}

type RevealCallback = () => void;

const observedCallbacks = new WeakMap<Element, RevealCallback>();
let sharedObserver: IntersectionObserver | null = null;

function getSharedObserver(): IntersectionObserver | null {
  if (typeof window === 'undefined' || typeof IntersectionObserver === 'undefined') {
    return null;
  }

  if (!sharedObserver) {
    sharedObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting || entry.boundingClientRect.top < 0) {
            const callback = observedCallbacks.get(entry.target);
            if (callback) {
              callback();
              observedCallbacks.delete(entry.target);
            }
            sharedObserver?.unobserve(entry.target);
          }
        }
      },
      {
        threshold: 0.08,
        rootMargin: '0px 0px -6% 0px',
      },
    );
  }

  return sharedObserver;
}

function prefersReducedMotionInitial(): boolean {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
    return false;
  }
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

export const ScrollReveal = memo(function ScrollReveal({
  children,
  variant = 'fade-up',
  delay = 0,
  duration = 0.7,
  className = '',
  as = 'div',
}: ScrollRevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [revealed, setRevealed] = useState(prefersReducedMotionInitial);

  useEffect(() => {
    if (revealed) return;

    const el = ref.current;
    if (!el) return;

    const observer = getSharedObserver();
    if (!observer) {
      setRevealed(true);
      return;
    }

    const rect = el.getBoundingClientRect();
    const vh = window.innerHeight || document.documentElement.clientHeight;
    if (rect.top <= vh * 0.94) {
      setRevealed(true);
      return;
    }

    observedCallbacks.set(el, () => setRevealed(true));
    observer.observe(el);

    return () => {
      observedCallbacks.delete(el);
      observer.unobserve(el);
    };
  }, [revealed]);

  const clampedDuration = Math.min(0.9, Math.max(0.5, duration));
  const clampedDelay = Math.max(0, Math.min(0.55, delay));

  const style = {
    '--sr-duration': `${clampedDuration}s`,
    '--sr-delay': `${clampedDelay}s`,
  } as CSSProperties;

  if (as === 'article') {
    return (
      <article
        ref={ref}
        style={style}
        data-revealed={revealed ? 'true' : 'false'}
        className={`sr-reveal sr-reveal--${variant} ${className}`}
      >
        {children}
      </article>
    );
  }

  return (
    <div
      ref={ref}
      style={style}
      data-revealed={revealed ? 'true' : 'false'}
      className={`sr-reveal sr-reveal--${variant} ${className}`}
    >
      {children}
    </div>
  );
});
