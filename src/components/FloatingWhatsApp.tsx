import {memo} from 'react';
import {MessageCircle} from 'lucide-react';
import {STUDIO_INFO} from '../data/studioData';
import {useLanguage} from '../i18n/LanguageContext';

export const FloatingWhatsApp = memo(function FloatingWhatsApp() {
  const {t} = useLanguage();

  return (
    <a
      href={STUDIO_INFO.whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={t.floatingWhatsapp.ariaLabel}
      className="group fixed bottom-[max(1rem,env(safe-area-inset-bottom))] left-[max(1rem,env(safe-area-inset-left))] z-40 inline-flex h-11 max-w-[calc(100vw-2rem)] items-center gap-2 rounded-full border border-[#F9F6F1]/25 bg-[#171513] px-4 text-xs font-medium tracking-wide text-[#F9F6F1] shadow-[0_10px_28px_rgba(0,0,0,0.35)] transition-transform duration-200 hover:-translate-y-0.5 hover:bg-[#9E7B42] hover:text-[#171513] sm:bottom-6 sm:left-6 sm:h-12 sm:gap-2.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C7A66B]"
    >
      <MessageCircle className="h-4 w-4 shrink-0 text-[#C7A66B] transition-colors group-hover:text-[#171513]" />
      <span className="whitespace-nowrap">{t.floatingWhatsapp.label}</span>
    </a>
  );
});
