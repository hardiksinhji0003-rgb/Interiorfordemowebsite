import {useCallback, useRef, useState} from 'react';
import {motion} from 'motion/react';
import {MoveHorizontal} from 'lucide-react';
import {TRANSFORMATION_PAIRS} from '../data/studioData';
import {ImageWithFallback} from './ImageWithFallback';

export function TransformationSection() {
  const [activeId, setActiveId] = useState(TRANSFORMATION_PAIRS[0].id);
  const [splitPercent, setSplitPercent] = useState(50);
  const [isDragging, setIsDragging] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const activePair =
    TRANSFORMATION_PAIRS.find((pair) => pair.id === activeId) || TRANSFORMATION_PAIRS[0];

  const updatePosition = useCallback((clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    if (rect.width <= 0) return;
    const raw = ((clientX - rect.left) / rect.width) * 100;
    const clamped = Math.min(96, Math.max(4, raw));
    setSplitPercent(clamped);
  }, []);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    setIsDragging(true);
    updatePosition(e.clientX);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging) return;
    updatePosition(e.clientX);
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
    setIsDragging(false);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      setSplitPercent((prev) => Math.max(4, prev - 4));
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      setSplitPercent((prev) => Math.min(96, prev + 4));
    }
  };

  return (
    <section
      id="transformations"
      className="border-b border-[#F9F6F1]/10 bg-[#171513] py-20 text-[#F9F6F1] sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <motion.div
          initial={{opacity: 0, y: 20}}
          whileInView={{opacity: 1, y: 0}}
          viewport={{once: true, amount: 0.2}}
          transition={{duration: 0.7, ease: [0.16, 1, 0.3, 1]}}
          className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end"
        >
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-[0.2em] text-[#C7A66B] uppercase">
              Before &amp; After · Spatial Transformation
            </p>
            <h2 className="font-editorial text-balance mt-4 text-[clamp(2rem,3.4vw,3.15rem)] font-normal leading-[1.12] tracking-tight text-[#F9F6F1]">
              Drag to Reveal the Architectural Transformation
            </h2>
          </div>

          <p className="max-w-md text-sm leading-relaxed text-[#B8B0A4]">
            Illustrative demo comparisons showing how raw architectural shells evolve into
            layered, tactile interiors.
          </p>
        </motion.div>

        {/* Comparison Category Switcher */}
        <div
          role="tablist"
          aria-label="Select room transformation comparison"
          className="mt-10 flex flex-wrap gap-2"
        >
          {TRANSFORMATION_PAIRS.map((pair) => {
            const isActive = pair.id === activeId;
            return (
              <button
                key={pair.id}
                role="tab"
                aria-selected={isActive}
                type="button"
                onClick={() => {
                  setActiveId(pair.id);
                  setSplitPercent(50);
                }}
                className={`min-h-[42px] rounded-sm px-4 py-2 text-xs font-medium tracking-wide whitespace-nowrap shrink-0 transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C7A66B] ${
                  isActive
                    ? 'bg-[#C7A66B] text-[#171513]'
                    : 'border border-[#F9F6F1]/15 bg-[#26221E] text-[#E7E0D5] hover:border-[#C7A66B]/60'
                }`}
              >
                {pair.label}
              </button>
            );
          })}
        </div>

        {/* Interactive Comparison Slider */}
        <motion.div
          initial={{opacity: 0, y: 24}}
          whileInView={{opacity: 1, y: 0}}
          viewport={{once: true, amount: 0.15}}
          transition={{duration: 0.8, ease: [0.16, 1, 0.3, 1]}}
          className="mt-8"
        >
          <div
            ref={containerRef}
            role="slider"
            tabIndex={0}
            aria-label={`${activePair.label} before and after comparison slider`}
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
              alt={`${activePair.label} — After interior design`}
              loading="eager"
              fallbackTitle={activePair.afterCaption}
              draggable={false}
              className="pointer-events-none absolute inset-0 h-full w-full object-cover"
            />

            {/* Top Clipped Layer: BEFORE (Raw Shell) */}
            <div
              style={{
                clipPath: `inset(0 ${100 - splitPercent}% 0 0)`,
              }}
              className="pointer-events-none absolute inset-0 will-change-[clip-path]"
            >
              <ImageWithFallback
                src={activePair.beforeImage}
                alt={`${activePair.label} — Before renovation`}
                loading="eager"
                fallbackTitle={activePair.beforeCaption}
                draggable={false}
                className="h-full w-full object-cover"
              />
            </div>

            {/* Subtle top/bottom vignette for clear BEFORE/AFTER legibility */}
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
              <span className="inline-block rounded-sm bg-[#171513]/85 px-3 py-1.5 text-[11px] font-semibold tracking-[0.18em] text-[#F9F6F1] uppercase backdrop-blur-sm">
                Before
              </span>
            </div>

            <div className="pointer-events-none absolute top-4 right-4 sm:top-6 sm:right-6">
              <span className="inline-block rounded-sm bg-[#C7A66B] px-3 py-1.5 text-[11px] font-semibold tracking-[0.18em] text-[#171513] uppercase">
                After
              </span>
            </div>

            {/* Vertical Divider Line + Handle */}
            <div
              style={{left: `${splitPercent}%`}}
              className="pointer-events-none absolute top-0 bottom-0 z-10 w-0.5 -translate-x-1/2 bg-[#F9F6F1]"
            >
              <div className="absolute top-1/2 left-1/2 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-[#171513]/20 bg-[#F9F6F1] text-[#171513] shadow-lg transition-transform duration-150">
                <MoveHorizontal className="h-5 w-5" />
              </div>
            </div>

            {/* Bottom Context Captions */}
            <div className="pointer-events-none absolute right-4 bottom-4 left-4 flex items-center justify-between gap-4 text-xs text-[#E7E0D5] sm:right-6 sm:bottom-5 sm:left-6">
              <span>{activePair.beforeCaption}</span>
              <span className="text-right">{activePair.afterCaption}</span>
            </div>
          </div>

          <div className="mt-5 flex flex-col justify-between gap-3 border-t border-[#F9F6F1]/12 pt-5 sm:flex-row sm:items-center">
            <div>
              <h3 className="font-editorial text-2xl font-normal text-[#F9F6F1]">
                {activePair.title}
              </h3>
              <p className="mt-1 text-sm text-[#B8B0A4]">{activePair.subtitle}</p>
            </div>
            <p className="tabular-nums text-xs tracking-wide text-[#C7A66B] whitespace-nowrap shrink-0">
              {Math.round(splitPercent)}% Before / {Math.round(100 - splitPercent)}% After
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
