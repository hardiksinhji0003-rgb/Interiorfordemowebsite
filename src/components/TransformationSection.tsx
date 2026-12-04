import {memo, useCallback, useEffect, useRef, useState} from 'react';
import {motion} from 'motion/react';
import {MoveHorizontal} from 'lucide-react';
import {TRANSFORMATION_PAIRS} from '../data/studioData';
import {useLanguage} from '../i18n/LanguageContext';
import {ImageWithFallback} from './ImageWithFallback';

export const TransformationSection = memo(function TransformationSection() {
  const {t} = useLanguage();
  const [activeId, setActiveId] = useState(TRANSFORMATION_PAIRS[0].id);
  const [splitPercent, setSplitPercent] = useState(50);

  const containerRef = useRef<HTMLDivElement>(null);
  const beforeClipRef = useRef<HTMLDivElement>(null);
  const dividerRef = useRef<HTMLDivElement>(null);
  const ratioLabelRef = useRef<HTMLParagraphElement>(null);

  const rectRef = useRef<DOMRect | null>(null);
  const isDraggingRef = useRef(false);
  const pendingPercentRef = useRef(50);
  const rafRef = useRef<number | null>(null);

  const activePair =
    TRANSFORMATION_PAIRS.find((pair) => pair.id === activeId) || TRANSFORMATION_PAIRS[0];
  const localizedPair = t.transformations.pairs[activePair.id] || activePair;

  const applyDomSplit = useCallback(
    (pct: number) => {
      if (beforeClipRef.current) {
        beforeClipRef.current.style.clipPath = `inset(0 ${100 - pct}% 0 0)`;
      }
      if (dividerRef.current) {
        dividerRef.current.style.left = `${pct}%`;
      }
      if (ratioLabelRef.current) {
        const rounded = Math.round(pct);
        ratioLabelRef.current.textContent = `${rounded}% ${t.transformations.beforeRatioLabel} / ${
          100 - rounded
        }% ${t.transformations.afterRatioLabel}`;
      }
      if (containerRef.current) {
        containerRef.current.setAttribute('aria-valuenow', String(Math.round(pct)));
      }
    },
    [t.transformations.afterRatioLabel, t.transformations.beforeRatioLabel],
  );

  useEffect(() => {
    applyDomSplit(splitPercent);
  }, [splitPercent, applyDomSplit]);

  useEffect(() => {
    return () => {
      if (rafRef.current !== null) {
        window.cancelAnimationFrame(rafRef.current);
      }
    };
  }, []);

  const scheduleUpdate = useCallback(
    (clientX: number) => {
      const rect = rectRef.current || containerRef.current?.getBoundingClientRect();
      if (!rect || rect.width <= 0) return;
      rectRef.current = rect;
      const raw = ((clientX - rect.left) / rect.width) * 100;
      pendingPercentRef.current = Math.min(96, Math.max(4, raw));

      if (rafRef.current === null) {
        rafRef.current = window.requestAnimationFrame(() => {
          rafRef.current = null;
          applyDomSplit(pendingPercentRef.current);
        });
      }
    },
    [applyDomSplit],
  );

  const handlePointerDown = useCallback(
    (e: React.PointerEvent<HTMLDivElement>) => {
      e.currentTarget.setPointerCapture(e.pointerId);
      rectRef.current = e.currentTarget.getBoundingClientRect();
      isDraggingRef.current = true;
      scheduleUpdate(e.clientX);
    },
    [scheduleUpdate],
  );

  const handlePointerMove = useCallback(
    (e: React.PointerEvent<HTMLDivElement>) => {
      if (!isDraggingRef.current) return;
      scheduleUpdate(e.clientX);
    },
    [scheduleUpdate],
  );

  const handlePointerUp = useCallback((e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDraggingRef.current) return;
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
    isDraggingRef.current = false;
    rectRef.current = null;
    setSplitPercent(pendingPercentRef.current);
  }, []);

  const handleKeyDown = useCallback((e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      setSplitPercent((prev) => {
        const next = Math.max(4, prev - 4);
        pendingPercentRef.current = next;
        return next;
      });
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      setSplitPercent((prev) => {
        const next = Math.min(96, prev + 4);
        pendingPercentRef.current = next;
        return next;
      });
    }
  }, []);

  return (
    <section
      id="transformations"
      className="section-cv border-b border-[#F9F6F1]/10 bg-[#171513] py-20 text-[#F9F6F1] sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <motion.div
          initial={{opacity: 0, y: 18}}
          whileInView={{opacity: 1, y: 0}}
          viewport={{once: true, amount: 0.2}}
          transition={{duration: 0.65, ease: [0.16, 1, 0.3, 1]}}
          className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end"
        >
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-[0.18em] text-[#C7A66B] uppercase">
              {t.transformations.kicker}
            </p>
            <h2 className="font-editorial text-balance mt-4 text-[clamp(1.95rem,3.3vw,3.1rem)] font-normal leading-[1.14] tracking-tight text-[#F9F6F1]">
              {t.transformations.heading}
            </h2>
          </div>

          <p className="max-w-md text-sm leading-relaxed text-[#B8B0A4]">
            {t.transformations.subtitle}
          </p>
        </motion.div>

        {/* Comparison Category Switcher */}
        <div
          role="tablist"
          aria-label={t.transformations.kicker}
          className="mt-10 flex flex-wrap gap-2"
        >
          {TRANSFORMATION_PAIRS.map((pair) => {
            const isActive = pair.id === activeId;
            const loc = t.transformations.pairs[pair.id] || pair;
            return (
              <button
                key={pair.id}
                role="tab"
                aria-selected={isActive}
                type="button"
                onClick={() => {
                  setActiveId(pair.id);
                  pendingPercentRef.current = 50;
                  setSplitPercent(50);
                }}
                className={`min-h-[42px] max-w-full rounded-sm px-3.5 py-2 text-left text-xs font-medium tracking-wide whitespace-normal transition-colors duration-200 sm:px-4 sm:whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C7A66B] ${
                  isActive
                    ? 'bg-[#C7A66B] text-[#171513]'
                    : 'border border-[#F9F6F1]/15 bg-[#26221E] text-[#E7E0D5] hover:border-[#C7A66B]/60'
                }`}
              >
                {loc.label}
              </button>
            );
          })}
        </div>

        {/* Interactive Comparison Slider */}
        <motion.div
          initial={{opacity: 0, y: 20}}
          whileInView={{opacity: 1, y: 0}}
          viewport={{once: true, amount: 0.15}}
          transition={{duration: 0.7, ease: [0.16, 1, 0.3, 1]}}
          className="mt-8"
        >
          <div
            ref={containerRef}
            role="slider"
            tabIndex={0}
            aria-label={localizedPair.label}
            aria-valuemin={4}
            aria-valuemax={96}
            aria-valuenow={Math.round(splitPercent)}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerCancel={handlePointerUp}
            onKeyDown={handleKeyDown}
            className="relative aspect-[4/3] w-full cursor-ew-resize overflow-hidden rounded-sm border border-[#F9F6F1]/15 bg-[#26221E] select-none touch-none sm:aspect-[16/10] lg:aspect-[16/9] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C7A66B]"
          >
            {/* Base Layer: AFTER (Finished Interior) */}
            <ImageWithFallback
              src={activePair.afterImage}
              alt={`${localizedPair.label} — ${t.transformations.afterBadge}`}
              loading="lazy"
              sizes="(max-width: 1280px) 100vw, 1280px"
              fallbackTitle={localizedPair.afterCaption}
              draggable={false}
              className="pointer-events-none absolute inset-0 h-full w-full object-cover"
            />

            {/* Top Clipped Layer: BEFORE (Raw Shell) */}
            <div
              ref={beforeClipRef}
              style={{
                clipPath: `inset(0 ${100 - splitPercent}% 0 0)`,
              }}
              className="pointer-events-none absolute inset-0 will-change-[clip-path]"
            >
              <ImageWithFallback
                src={activePair.beforeImage}
                alt={`${localizedPair.label} — ${t.transformations.beforeBadge}`}
                loading="lazy"
                sizes="(max-width: 1280px) 100vw, 1280px"
                fallbackTitle={localizedPair.beforeCaption}
                draggable={false}
                className="h-full w-full object-cover"
              />
            </div>

            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-[#12100E]/60 to-transparent"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#12100E]/70 to-transparent"
            />

            {/* BEFORE & AFTER Labels */}
            <div className="pointer-events-none absolute top-4 left-4 sm:top-6 sm:left-6">
              <span className="inline-block rounded-sm bg-[#171513]/85 px-3 py-1.5 text-[11px] font-semibold tracking-[0.16em] text-[#F9F6F1] uppercase backdrop-blur-sm">
                {t.transformations.beforeBadge}
              </span>
            </div>

            <div className="pointer-events-none absolute top-4 right-4 sm:top-6 sm:right-6">
              <span className="inline-block rounded-sm bg-[#C7A66B] px-3 py-1.5 text-[11px] font-semibold tracking-[0.16em] text-[#171513] uppercase">
                {t.transformations.afterBadge}
              </span>
            </div>

            {/* Vertical Divider Line + Handle */}
            <div
              ref={dividerRef}
              style={{left: `${splitPercent}%`}}
              className="pointer-events-none absolute top-0 bottom-0 z-10 w-0.5 -translate-x-1/2 bg-[#F9F6F1] will-change-[left]"
            >
              <div className="absolute top-1/2 left-1/2 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-[#171513]/20 bg-[#F9F6F1] text-[#171513] shadow-lg">
                <MoveHorizontal className="h-5 w-5" />
              </div>
            </div>

            {/* Bottom Context Captions */}
            <div className="pointer-events-none absolute right-3.5 bottom-3.5 left-3.5 flex items-end justify-between gap-3 text-[11px] leading-tight text-[#E7E0D5] sm:right-6 sm:bottom-5 sm:left-6 sm:text-xs">
              <span className="max-w-[46%]">{localizedPair.beforeCaption}</span>
              <span className="max-w-[46%] text-right">{localizedPair.afterCaption}</span>
            </div>
          </div>

          <div className="mt-5 flex flex-col justify-between gap-3 border-t border-[#F9F6F1]/12 pt-5 sm:flex-row sm:items-center">
            <div>
              <h3 className="font-editorial text-2xl font-normal text-[#F9F6F1]">
                {localizedPair.title}
              </h3>
              <p className="mt-1 text-sm text-[#B8B0A4]">{localizedPair.subtitle}</p>
            </div>
            <p
              ref={ratioLabelRef}
              className="tabular-nums text-xs tracking-wide text-[#C7A66B] whitespace-nowrap shrink-0"
            >
              {Math.round(splitPercent)}% {t.transformations.beforeRatioLabel} /{' '}
              {Math.round(100 - splitPercent)}% {t.transformations.afterRatioLabel}
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
});
