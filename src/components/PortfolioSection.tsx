import {useEffect, useState} from 'react';
import {AnimatePresence, motion} from 'motion/react';
import {ChevronLeft, ChevronRight, Expand, X} from 'lucide-react';
import {
  PORTFOLIO_CATEGORIES,
  PORTFOLIO_ITEMS,
  type PortfolioCategory,
  type PortfolioItem,
} from '../data/studioData';
import {ImageWithFallback} from './ImageWithFallback';

interface PortfolioSectionProps {
  onDiscussConcept: (conceptTitle: string) => void;
}

export function PortfolioSection({onDiscussConcept}: PortfolioSectionProps) {
  const [activeCategory, setActiveCategory] = useState<PortfolioCategory>('All');
  const [selectedItem, setSelectedItem] = useState<PortfolioItem | null>(null);

  const filteredItems =
    activeCategory === 'All'
      ? PORTFOLIO_ITEMS
      : PORTFOLIO_ITEMS.filter((item) => item.category === activeCategory);

  const selectedIndex = selectedItem
    ? filteredItems.findIndex((item) => item.id === selectedItem.id)
    : -1;

  const goPrev = () => {
    if (filteredItems.length === 0) return;
    const prevIdx = (selectedIndex - 1 + filteredItems.length) % filteredItems.length;
    setSelectedItem(filteredItems[prevIdx]);
  };

  const goNext = () => {
    if (filteredItems.length === 0) return;
    const nextIdx = (selectedIndex + 1) % filteredItems.length;
    setSelectedItem(filteredItems[nextIdx]);
  };

  useEffect(() => {
    if (!selectedItem) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedItem(null);
      if (e.key === 'ArrowLeft') goPrev();
      if (e.key === 'ArrowRight') goNext();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  });

  return (
    <section
      id="portfolio"
      className="border-b border-[#171513]/10 bg-[#F9F6F1] py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-[0.2em] text-[#9E7B42] uppercase">
              Conceptual Portfolio Showcase
            </p>
            <h2 className="font-editorial text-balance mt-4 text-[clamp(2rem,3.4vw,3.15rem)] font-normal leading-[1.12] tracking-tight text-[#171513]">
              Curated Spatial Concepts Across Every Room
            </h2>
          </div>

          <p className="max-w-md text-sm leading-relaxed text-[#615B53]">
            Illustrative conceptual interior studies showcasing our material direction across
            living spaces, private suites, kitchens, and commercial environments.
          </p>
        </div>

        {/* Category Filter Tabs */}
        <div
          role="tablist"
          aria-label="Filter interior concepts by category"
          className="mt-10 flex flex-wrap items-center gap-2 border-b border-[#171513]/10 pb-6"
        >
          {PORTFOLIO_CATEGORIES.map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                role="tab"
                aria-selected={isActive}
                type="button"
                onClick={() => setActiveCategory(category)}
                className={`min-h-[40px] rounded-sm px-4 py-2 text-xs font-medium tracking-wide whitespace-nowrap shrink-0 transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9E7B42] ${
                  isActive
                    ? 'bg-[#171513] text-[#F9F6F1]'
                    : 'bg-[#F1ECE3] text-[#26221E] hover:bg-[#E5DDD0]'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Editorial Bento / Masonry Grid */}
        <motion.div
          layout
          className="mt-10 grid auto-rows-[270px] grid-cols-1 gap-6 md:grid-cols-3 lg:auto-rows-[300px]"
        >
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item) => (
              <motion.article
                layout
                key={item.id}
                initial={{opacity: 0, scale: 0.98}}
                animate={{opacity: 1, scale: 1}}
                exit={{opacity: 0, scale: 0.98}}
                transition={{duration: 0.35, ease: [0.16, 1, 0.3, 1]}}
                className={`group relative overflow-hidden rounded-sm border border-[#171513]/10 bg-[#E5DDD0] ${
                  activeCategory === 'All' ? item.aspectClass : 'md:col-span-1 md:row-span-1'
                }`}
              >
                <button
                  type="button"
                  onClick={() => setSelectedItem(item)}
                  aria-label={`Open full-screen view of ${item.title}`}
                  className="relative block h-full w-full text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9E7B42]"
                >
                  <ImageWithFallback
                    src={item.image}
                    alt={`${item.title} — ${item.disclaimer}`}
                    loading="lazy"
                    fallbackTitle={item.title}
                    className={`h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05] ${
                      item.imagePosition || 'object-center'
                    }`}
                  />

                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#171513]/85 via-[#171513]/25 to-transparent opacity-85 transition-opacity duration-300 group-hover:opacity-95"
                  />

                  <div className="absolute top-4 right-4 flex h-10 w-10 items-center justify-center rounded-sm bg-[#171513]/65 text-[#F9F6F1] opacity-0 backdrop-blur-sm transition-opacity duration-200 group-hover:opacity-100">
                    <Expand className="h-4 w-4" />
                  </div>

                  <div className="absolute right-5 bottom-5 left-5 text-[#F9F6F1]">
                    <p className="text-xs tracking-wide text-[#C7A66B]">
                      {item.category} · {item.disclaimer}
                    </p>
                    <h3 className="font-editorial mt-1.5 text-2xl font-normal text-[#F9F6F1]">
                      {item.title}
                    </h3>
                  </div>
                </button>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Full-Screen Lightbox */}
      <AnimatePresence>
        {selectedItem && (
          <motion.div
            initial={{opacity: 0}}
            animate={{opacity: 1}}
            exit={{opacity: 0}}
            transition={{duration: 0.2}}
            role="dialog"
            aria-modal="true"
            aria-label={selectedItem.title}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#12100E]/92 p-4 backdrop-blur-md sm:p-8"
            onClick={() => setSelectedItem(null)}
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="relative flex max-h-[92vh] w-full max-w-6xl flex-col overflow-hidden rounded-sm border border-[#F9F6F1]/15 bg-[#171513] text-[#F9F6F1] lg:grid lg:grid-cols-12"
            >
              <button
                type="button"
                aria-label="Close lightbox"
                onClick={() => setSelectedItem(null)}
                className="absolute top-4 right-4 z-20 inline-flex h-11 w-11 items-center justify-center rounded-sm bg-[#171513]/80 text-[#F9F6F1] transition-colors hover:bg-[#C7A66B] hover:text-[#171513] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C7A66B]"
              >
                <X className="h-5 w-5" />
              </button>

              <div className="relative aspect-[16/10] w-full bg-[#26221E] lg:col-span-8 lg:aspect-auto lg:min-h-[540px]">
                <ImageWithFallback
                  src={selectedItem.image}
                  alt={selectedItem.title}
                  loading="eager"
                  fallbackTitle={selectedItem.title}
                  className={`h-full w-full object-cover ${
                    selectedItem.imagePosition || 'object-center'
                  }`}
                />

                {filteredItems.length > 1 && (
                  <div className="absolute right-4 bottom-4 flex items-center gap-2">
                    <button
                      type="button"
                      aria-label="Previous concept"
                      onClick={goPrev}
                      className="inline-flex h-10 w-10 items-center justify-center rounded-sm bg-[#171513]/75 text-[#F9F6F1] backdrop-blur-sm transition-colors hover:bg-[#C7A66B] hover:text-[#171513]"
                    >
                      <ChevronLeft className="h-5 w-5" />
                    </button>
                    <button
                      type="button"
                      aria-label="Next concept"
                      onClick={goNext}
                      className="inline-flex h-10 w-10 items-center justify-center rounded-sm bg-[#171513]/75 text-[#F9F6F1] backdrop-blur-sm transition-colors hover:bg-[#C7A66B] hover:text-[#171513]"
                    >
                      <ChevronRight className="h-5 w-5" />
                    </button>
                  </div>
                )}
              </div>

              <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-4">
                <div>
                  <p className="text-xs tracking-[0.14em] text-[#C7A66B] uppercase">
                    {selectedItem.category}
                  </p>
                  <h3 className="font-editorial mt-3 text-3xl font-normal text-[#F9F6F1]">
                    {selectedItem.title}
                  </h3>
                  <p className="mt-4 text-sm leading-relaxed text-[#D7CFC3]">
                    {selectedItem.conceptNote}
                  </p>

                  <div className="mt-6 border-t border-[#F9F6F1]/12 pt-5">
                    <p className="text-xs tracking-wide text-[#B8B0A4]">Material Direction</p>
                    <p className="mt-1.5 text-sm text-[#F9F6F1]">{selectedItem.palette}</p>
                  </div>

                  <p className="mt-5 text-xs text-[#B8B0A4]">{selectedItem.disclaimer}</p>
                </div>

                <div className="mt-8 border-t border-[#F9F6F1]/12 pt-6">
                  <button
                    type="button"
                    onClick={() => {
                      const title = selectedItem.title;
                      setSelectedItem(null);
                      onDiscussConcept(title);
                    }}
                    className="inline-flex min-h-[44px] w-full items-center justify-center rounded-sm bg-[#C7A66B] px-5 py-3 text-xs font-semibold tracking-[0.14em] text-[#171513] uppercase transition-colors hover:bg-[#F9F6F1]"
                  >
                    Discuss Similar Concept
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
