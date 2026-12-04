import {memo, useCallback, useEffect, useMemo, useState} from 'react';
import {AnimatePresence, motion} from 'motion/react';
import {ChevronLeft, ChevronRight, Expand, X} from 'lucide-react';
import {
  PORTFOLIO_CATEGORIES,
  PORTFOLIO_ITEMS,
  type PortfolioCategory,
  type PortfolioItem,
} from '../data/studioData';
import {useLanguage} from '../i18n/LanguageContext';
import {ImageWithFallback} from './ImageWithFallback';
import {ScrollReveal} from './ScrollReveal';

interface PortfolioSectionProps {
  onDiscussConcept: (conceptTitle: string) => void;
}

export const PortfolioSection = memo(function PortfolioSection({
  onDiscussConcept,
}: PortfolioSectionProps) {
  const {t} = useLanguage();
  const [activeCategory, setActiveCategory] = useState<PortfolioCategory>('All');
  const [selectedItem, setSelectedItem] = useState<PortfolioItem | null>(null);

  const filteredItems = useMemo(
    () =>
      activeCategory === 'All'
        ? PORTFOLIO_ITEMS
        : PORTFOLIO_ITEMS.filter((item) => item.category === activeCategory),
    [activeCategory],
  );

  const selectedIndex = useMemo(
    () =>
      selectedItem
        ? filteredItems.findIndex((item) => item.id === selectedItem.id)
        : -1,
    [filteredItems, selectedItem],
  );

  const goPrev = useCallback(() => {
    if (filteredItems.length === 0) return;
    const prevIdx = (selectedIndex - 1 + filteredItems.length) % filteredItems.length;
    setSelectedItem(filteredItems[prevIdx]);
  }, [filteredItems, selectedIndex]);

  const goNext = useCallback(() => {
    if (filteredItems.length === 0) return;
    const nextIdx = (selectedIndex + 1) % filteredItems.length;
    setSelectedItem(filteredItems[nextIdx]);
  }, [filteredItems, selectedIndex]);

  useEffect(() => {
    if (!selectedItem) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedItem(null);
      else if (e.key === 'ArrowLeft') goPrev();
      else if (e.key === 'ArrowRight') goNext();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedItem, goPrev, goNext]);

  const selectedLocalized = selectedItem
    ? t.portfolio.items[selectedItem.id] || selectedItem
    : null;

  return (
    <section
      id="portfolio"
      className="section-cv border-b border-[#171513]/10 bg-[#F9F6F1] py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <ScrollReveal variant="fade-right" duration={0.7} className="max-w-2xl">
            <p className="text-xs font-medium tracking-[0.18em] text-[#9E7B42] uppercase">
              {t.portfolio.kicker}
            </p>
            <h2 className="font-editorial text-balance mt-4 text-[clamp(1.95rem,3.3vw,3.1rem)] font-normal leading-[1.14] tracking-tight text-[#171513]">
              {t.portfolio.heading}
            </h2>
          </ScrollReveal>

          <ScrollReveal variant="fade-left" delay={0.08} duration={0.7} className="max-w-md">
            <p className="text-sm leading-relaxed text-[#615B53]">
              {t.portfolio.subtitle}
            </p>
          </ScrollReveal>
        </div>

        {/* Category Filter Tabs */}
        <ScrollReveal variant="fade-up" delay={0.06} duration={0.6} className="mt-10">
          <div
            role="tablist"
            aria-label={t.portfolio.kicker}
            className="flex flex-wrap items-center gap-2 border-b border-[#171513]/10 pb-6"
          >
            {PORTFOLIO_CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
              const categoryLabel = t.portfolio.categories[category] || category;
              return (
                <button
                  key={category}
                  role="tab"
                  aria-selected={isActive}
                  type="button"
                  onClick={() => setActiveCategory(category)}
                  className={`min-h-[40px] max-w-full rounded-sm px-3.5 py-2 text-center text-xs font-medium tracking-wide whitespace-normal transition-colors duration-200 sm:px-4 sm:whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9E7B42] ${
                    isActive
                      ? 'bg-[#171513] text-[#F9F6F1]'
                      : 'bg-[#F1ECE3] text-[#26221E] hover:bg-[#E5DDD0]'
                  }`}
                >
                  {categoryLabel}
                </button>
              );
            })}
          </div>
        </ScrollReveal>

        {/* Editorial Bento / Masonry Grid */}
        <div className="mt-10 grid auto-rows-[270px] grid-cols-1 gap-6 md:grid-cols-3 lg:auto-rows-[300px]">
          <AnimatePresence mode="popLayout" initial={false}>
            {filteredItems.map((item, index) => {
              const loc = t.portfolio.items[item.id] || item;
              const catLabel = t.portfolio.categories[item.category] || item.category;
              return (
                <motion.article
                  key={item.id}
                  initial={{opacity: 0, scale: 0.985}}
                  animate={{opacity: 1, scale: 1}}
                  exit={{opacity: 0, scale: 0.985}}
                  transition={{duration: 0.25, ease: [0.16, 1, 0.3, 1]}}
                  className={`group relative overflow-hidden rounded-sm border border-[#171513]/10 ${
                    item.containImage ? 'bg-[#FCFBF9]' : 'bg-[#E5DDD0]'
                  } ${activeCategory === 'All' ? item.aspectClass : 'md:col-span-1 md:row-span-1'}`}
                >
                  <ScrollReveal
                    variant="zoom-in"
                    duration={0.65}
                    delay={(index % 3) * 0.08}
                    className="h-full w-full"
                  >
                    <button
                      type="button"
                      onClick={() => setSelectedItem(item)}
                      aria-label={loc.title}
                      className="relative block h-full w-full text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9E7B42]"
                    >
                    <ImageWithFallback
                      src={item.image}
                      alt={`${loc.title} — ${loc.badgeLabel}`}
                      loading="lazy"
                      sizes={
                        item.aspectClass.includes('col-span-2')
                          ? '(max-width: 768px) 100vw, 66vw'
                          : '(max-width: 768px) 100vw, 33vw'
                      }
                      fallbackTitle={loc.title}
                      className={`h-full w-full transition-transform duration-500 ease-out group-hover:scale-[1.04] ${
                        item.containImage
                          ? 'object-contain p-5 pb-20'
                          : 'object-cover object-center'
                      }`}
                    />

                    <div
                      aria-hidden="true"
                      className={`absolute inset-0 transition-opacity duration-200 ${
                        item.containImage
                          ? 'bg-gradient-to-t from-[#171513]/90 via-[#171513]/20 to-transparent opacity-90'
                          : 'bg-gradient-to-t from-[#171513]/85 via-[#171513]/25 to-transparent opacity-85 group-hover:opacity-95'
                      }`}
                    />

                    <div className="absolute top-4 right-4 flex h-10 w-10 items-center justify-center rounded-sm bg-[#171513]/70 text-[#F9F6F1] opacity-85 backdrop-blur-sm transition-opacity duration-200 sm:opacity-0 sm:group-hover:opacity-100">
                      <Expand className="h-4 w-4" />
                    </div>

                    <div className="absolute right-5 bottom-5 left-5 text-[#F9F6F1]">
                      <p className="text-xs tracking-wide text-[#C7A66B]">
                        {catLabel} · {loc.badgeLabel}
                      </p>
                      <h3 className="font-editorial mt-1.5 text-2xl font-normal text-[#F9F6F1]">
                        {loc.title}
                      </h3>
                    </div>
                    </button>
                  </ScrollReveal>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </div>
      </div>

      {/* Full-Screen Lightbox */}
      <AnimatePresence>
        {selectedItem && selectedLocalized && (
          <motion.div
            initial={{opacity: 0}}
            animate={{opacity: 1}}
            exit={{opacity: 0}}
            transition={{duration: 0.18}}
            role="dialog"
            aria-modal="true"
            aria-label={selectedLocalized.title}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#12100E]/92 p-3 backdrop-blur-md sm:p-8"
            onClick={() => setSelectedItem(null)}
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="relative flex max-h-[90dvh] w-full max-w-6xl flex-col overflow-y-auto overscroll-contain rounded-sm border border-[#F9F6F1]/15 bg-[#171513] text-[#F9F6F1] lg:grid lg:grid-cols-12 lg:overflow-hidden"
            >
              <button
                type="button"
                aria-label={t.portfolio.closeLightbox}
                onClick={() => setSelectedItem(null)}
                className="absolute top-3 right-3 z-20 inline-flex h-11 w-11 items-center justify-center rounded-sm bg-[#171513]/85 text-[#F9F6F1] transition-colors hover:bg-[#C7A66B] hover:text-[#171513] sm:top-4 sm:right-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C7A66B]"
              >
                <X className="h-5 w-5" />
              </button>

              <div
                className={`relative aspect-[16/10] w-full shrink-0 lg:col-span-8 lg:aspect-auto lg:min-h-[560px] ${
                  selectedItem.containImage ? 'bg-[#FCFBF9] p-5 sm:p-6' : 'bg-[#26221E]'
                }`}
              >
                <ImageWithFallback
                  src={selectedItem.image}
                  alt={selectedLocalized.title}
                  loading="eager"
                  sizes="(max-width: 1024px) 100vw, 66vw"
                  fallbackTitle={selectedLocalized.title}
                  className={`h-full w-full ${
                    selectedItem.containImage
                      ? 'object-contain'
                      : 'object-cover object-center'
                  }`}
                />

                {filteredItems.length > 1 && (
                  <div className="absolute right-4 bottom-4 flex items-center gap-2">
                    <button
                      type="button"
                      aria-label={t.portfolio.prevWork}
                      onClick={goPrev}
                      className="inline-flex h-10 w-10 items-center justify-center rounded-sm bg-[#171513]/80 text-[#F9F6F1] backdrop-blur-sm transition-colors hover:bg-[#C7A66B] hover:text-[#171513]"
                    >
                      <ChevronLeft className="h-5 w-5" />
                    </button>
                    <button
                      type="button"
                      aria-label={t.portfolio.nextWork}
                      onClick={goNext}
                      className="inline-flex h-10 w-10 items-center justify-center rounded-sm bg-[#171513]/80 text-[#F9F6F1] backdrop-blur-sm transition-colors hover:bg-[#C7A66B] hover:text-[#171513]"
                    >
                      <ChevronRight className="h-5 w-5" />
                    </button>
                  </div>
                )}
              </div>

              <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-4">
                <div>
                  <p className="text-xs tracking-[0.14em] text-[#C7A66B] uppercase">
                    {t.portfolio.categories[selectedItem.category] || selectedItem.category}
                  </p>
                  <h3 className="font-editorial mt-3 text-3xl font-normal text-[#F9F6F1]">
                    {selectedLocalized.title}
                  </h3>
                  <p className="mt-4 text-sm leading-relaxed text-[#D7CFC3]">
                    {selectedLocalized.conceptNote}
                  </p>

                  <div className="mt-6 border-t border-[#F9F6F1]/12 pt-5">
                    <p className="text-xs tracking-wide text-[#B8B0A4]">
                      {t.portfolio.materialLabel}
                    </p>
                    <p className="mt-1.5 text-sm text-[#F9F6F1]">
                      {selectedLocalized.palette}
                    </p>
                  </div>

                  <p className="mt-5 text-xs text-[#B8B0A4]">{selectedLocalized.badgeLabel}</p>
                </div>

                <div className="mt-8 border-t border-[#F9F6F1]/12 pt-6">
                  <button
                    type="button"
                    onClick={() => {
                      const title = selectedLocalized.title;
                      setSelectedItem(null);
                      onDiscussConcept(title);
                    }}
                    className="inline-flex min-h-[44px] w-full items-center justify-center rounded-sm bg-[#C7A66B] px-5 py-3 text-xs font-semibold tracking-[0.12em] text-[#171513] uppercase transition-colors hover:bg-[#F9F6F1]"
                  >
                    {t.portfolio.discussSimilarBtn}
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
});
