import {memo, useEffect, useRef, useState} from 'react';
import {Check, ChevronDown, Globe} from 'lucide-react';
import {SUPPORTED_LANGUAGES, type LanguageCode} from '../i18n/types';
import {useLanguage} from '../i18n/LanguageContext';

interface LanguageSelectorProps {
  isSolid: boolean;
  compact?: boolean;
}

export const LanguageSelector = memo(function LanguageSelector({
  isSolid,
  compact = false,
}: LanguageSelectorProps) {
  const {language, setLanguage, t} = useLanguage();
  const [open, setOpen] = useState(false);
  const wrapperRef = useRef<HTMLDivElement>(null);

  const triggerRef = useRef<HTMLButtonElement>(null);
  const optionRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const currentLang =
    SUPPORTED_LANGUAGES.find((item) => item.code === language) || SUPPORTED_LANGUAGES[0];

  useEffect(() => {
    if (!open) return;

    const currentIdx = SUPPORTED_LANGUAGES.findIndex((item) => item.code === language);
    optionRefs.current[currentIdx >= 0 ? currentIdx : 0]?.focus();

    const handleClickOutside = (e: MouseEvent) => {
      if (wrapperRef.current && !wrapperRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false);
        triggerRef.current?.focus();
        return;
      }

      if (e.key === 'ArrowDown' || e.key === 'ArrowUp' || e.key === 'Home' || e.key === 'End') {
        e.preventDefault();
        const total = SUPPORTED_LANGUAGES.length;
        const activeIndex = optionRefs.current.findIndex((el) => el === document.activeElement);
        let nextIndex = activeIndex >= 0 ? activeIndex : 0;

        if (e.key === 'ArrowDown') nextIndex = (nextIndex + 1) % total;
        if (e.key === 'ArrowUp') nextIndex = (nextIndex - 1 + total) % total;
        if (e.key === 'Home') nextIndex = 0;
        if (e.key === 'End') nextIndex = total - 1;

        optionRefs.current[nextIndex]?.focus();
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [open, language]);

  const handleSelect = (code: LanguageCode) => {
    setLanguage(code);
    setOpen(false);
    triggerRef.current?.focus();
  };

  return (
    <div ref={wrapperRef} className="relative shrink-0">
      <button
        ref={triggerRef}
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={t.nav.languageLabel}
        onClick={() => setOpen((prev) => !prev)}
        className={`inline-flex min-h-[40px] items-center gap-1 rounded-sm border px-2 py-1.5 text-xs font-medium tracking-wide whitespace-nowrap shrink-0 transition-colors duration-200 min-[390px]:gap-1.5 min-[390px]:px-2.5 sm:py-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C7A66B] ${
          isSolid
            ? 'border-[#171513]/15 bg-transparent text-[#171513] hover:border-[#9E7B42] hover:text-[#9E7B42]'
            : 'border-[#F9F6F1]/25 bg-[#171513]/35 text-[#F9F6F1] backdrop-blur-sm hover:border-[#C7A66B] hover:text-[#C7A66B]'
        }`}
      >
        <Globe className="h-3.5 w-3.5 shrink-0" />
        {compact ? (
          <>
            <span className="xl:hidden">{currentLang.shortLabel}</span>
            <span className="hidden xl:inline">{currentLang.nativeLabel}</span>
          </>
        ) : (
          <span>{currentLang.nativeLabel}</span>
        )}
        <ChevronDown
          className={`h-3.5 w-3.5 shrink-0 transition-transform duration-200 ${
            open ? 'rotate-180' : ''
          }`}
        />
      </button>

      {open && (
        <ul
          role="listbox"
          aria-label={t.nav.languageLabel}
          className="absolute right-0 z-50 mt-2 min-w-[168px] max-w-[calc(100vw-1.5rem)] overflow-hidden rounded-sm border border-[#171513]/15 bg-[#F9F6F1] py-1.5 text-[#171513] shadow-[0_14px_34px_rgba(23,21,19,0.16)]"
        >
          {SUPPORTED_LANGUAGES.map((item, idx) => {
            const selected = item.code === language;
            return (
              <li key={item.code} role="option" aria-selected={selected}>
                <button
                  ref={(el) => {
                    optionRefs.current[idx] = el;
                  }}
                  type="button"
                  onClick={() => handleSelect(item.code)}
                  className={`flex min-h-[42px] w-full items-center justify-between gap-3 px-4 py-2 text-left text-xs transition-colors focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[#C7A66B] ${
                    selected
                      ? 'bg-[#171513] font-semibold text-[#F9F6F1]'
                      : 'text-[#26221E] hover:bg-[#F1ECE3]'
                  }`}
                >
                  <span className="flex items-center gap-2">
                    <span>{item.nativeLabel}</span>
                    <span
                      className={`text-[10px] tracking-wider uppercase ${
                        selected ? 'text-[#C7A66B]' : 'text-[#615B53]'
                      }`}
                    >
                      {item.shortLabel}
                    </span>
                  </span>
                  {selected && <Check className="h-3.5 w-3.5 text-[#C7A66B]" />}
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
});
