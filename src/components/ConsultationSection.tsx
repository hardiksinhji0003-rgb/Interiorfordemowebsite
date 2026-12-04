import {memo, useEffect, useMemo, useState} from 'react';
import {motion} from 'motion/react';
import {Calendar, Clock, ExternalLink, MessageCircle} from 'lucide-react';
import {
  STUDIO_HOURS,
  STUDIO_INFO,
  SUGGESTED_TIME_SLOTS,
} from '../data/studioData';
import {useLanguage} from '../i18n/LanguageContext';

interface ConsultationSectionProps {
  preselectedTopic: string;
}

interface OpenDayOption {
  iso: string;
  weekday: string;
  dayLabel: string;
}

function formatIsoLocal(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function isSundayIso(iso: string): boolean {
  if (!iso) return false;
  const [y, m, d] = iso.split('-').map(Number);
  if (!y || !m || !d) return false;
  const localDate = new Date(y, m - 1, d);
  return localDate.getDay() === 0;
}

function getUpcomingOpenDays(count: number, locale: string): OpenDayOption[] {
  const days: OpenDayOption[] = [];
  const cursor = new Date();
  cursor.setHours(0, 0, 0, 0);
  cursor.setDate(cursor.getDate() + 1);

  while (days.length < count) {
    if (cursor.getDay() !== 0) {
      days.push({
        iso: formatIsoLocal(cursor),
        weekday: cursor.toLocaleDateString(locale, {weekday: 'short'}),
        dayLabel: cursor.toLocaleDateString(locale, {day: 'numeric', month: 'short'}),
      });
    }
    cursor.setDate(cursor.getDate() + 1);
  }
  return days;
}

export const ConsultationSection = memo(function ConsultationSection({
  preselectedTopic,
}: ConsultationSectionProps) {
  const {language, t} = useLanguage();
  const locale = language === 'gu' ? 'gu-IN' : language === 'hi' ? 'hi-IN' : 'en-IN';
  const upcomingDays = useMemo(() => getUpcomingOpenDays(6, locale), [locale]);
  const minDateIso = upcomingDays[0]?.iso ?? '';

  const [selectedDate, setSelectedDate] = useState<string>(upcomingDays[0]?.iso ?? '');
  const [selectedSlot, setSelectedSlot] = useState<string>(SUGGESTED_TIME_SLOTS[0]);
  const [consultationTypeIndex, setConsultationTypeIndex] = useState<number>(0);
  const [customerName, setCustomerName] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [requirements, setRequirements] = useState('');

  const [dateError, setDateError] = useState('');
  const [formError, setFormError] = useState('');
  const [preparedUrl, setPreparedUrl] = useState('');

  const consultationType =
    t.consultation.consultationTypes[consultationTypeIndex] ||
    t.consultation.consultationTypes[0];

  useEffect(() => {
    if (preselectedTopic) {
      setRequirements((prev) => {
        const prefix = `${t.consultation.interestedPrefix} ${preselectedTopic}. `;
        if (prev.includes(preselectedTopic)) return prev;
        return `${prefix}${prev}`.trim();
      });
      setPreparedUrl('');
    }
  }, [preselectedTopic, t.consultation.interestedPrefix]);

  const handleDateChange = (iso: string) => {
    setPreparedUrl('');
    if (isSundayIso(iso)) {
      setDateError(t.consultation.sundayError);
      setSelectedDate('');
      return;
    }
    setDateError('');
    setSelectedDate(iso);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError('');

    if (!selectedDate || isSundayIso(selectedDate)) {
      setFormError(t.consultation.validationDate);
      return;
    }

    if (!customerName.trim()) {
      setFormError(t.consultation.validationName);
      return;
    }

    const digitsOnly = phoneNumber.replace(/\D/g, '');
    if (digitsOnly.length < 8) {
      setFormError(t.consultation.validationPhone);
      return;
    }

    const formattedDate = (() => {
      const [y, m, d] = selectedDate.split('-').map(Number);
      return new Date(y, m - 1, d).toLocaleDateString('en-IN', {
        weekday: 'long',
        day: 'numeric',
        month: 'long',
        year: 'numeric',
      });
    })();

    const lines = [
      'Hello Paryavas Design Studio,',
      'I would like to request a consultation appointment:',
      '',
      `Name: ${customerName.trim()}`,
      `Phone: ${phoneNumber.trim()}`,
      `Preferred Date: ${formattedDate}`,
      `Suggested Time Slot: ${selectedSlot}`,
      `Consultation Type: ${consultationType}`,
      `Project Requirements: ${requirements.trim() || 'To be discussed during consultation'}`,
      '',
      'Please let me know once this appointment is confirmed.',
    ];

    const url = `${STUDIO_INFO.whatsappUrl}?text=${encodeURIComponent(lines.join('\n'))}`;
    setPreparedUrl(url);

    const anchor = document.createElement('a');
    anchor.href = url;
    anchor.target = '_blank';
    anchor.rel = 'noopener noreferrer';
    anchor.click();
  };

  return (
    <section
      id="consultation"
      className="section-cv border-b border-[#171513]/10 bg-[#F1ECE3]/70 py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left: Heading + Verified Working Hours */}
          <motion.div
            initial={{opacity: 0, y: 20}}
            whileInView={{opacity: 1, y: 0}}
            viewport={{once: true, amount: 0.2}}
            transition={{duration: 0.7, ease: [0.16, 1, 0.3, 1]}}
            className="flex min-w-0 flex-col justify-between lg:col-span-5"
          >
            <div>
              <p className="text-xs font-medium tracking-[0.18em] text-[#9E7B42] uppercase">
                {t.consultation.kicker}
              </p>
              <h2 className="font-editorial text-balance mt-4 text-[clamp(1.95rem,3.3vw,3.05rem)] font-normal leading-[1.12] tracking-tight text-[#171513]">
                {t.consultation.heading}
              </h2>
              <p className="mt-5 text-base leading-relaxed text-[#26221E]">
                {t.consultation.subtitle}
              </p>

              {/* Studio Working Hours */}
              <div className="mt-10 rounded-sm border border-[#171513]/12 bg-[#F9F6F1] p-6 sm:p-7">
                <div className="flex items-center gap-2.5 border-b border-[#171513]/10 pb-4">
                  <Clock className="h-4 w-4 text-[#9E7B42]" />
                  <h3 className="font-editorial text-2xl font-medium text-[#171513]">
                    {t.consultation.hoursTitle}
                  </h3>
                </div>

                <dl className="mt-4 divide-y divide-[#171513]/8 text-sm">
                  {STUDIO_HOURS.map((item) => (
                    <div
                      key={item.day}
                      className="flex items-center justify-between gap-4 py-2.5"
                    >
                      <dt className="font-medium text-[#26221E]">
                        {t.consultation.days[item.day] || item.day}
                      </dt>
                      <dd
                        className={`tabular-nums ${
                          item.closed
                            ? 'font-semibold tracking-wider text-[#9E7B42]'
                            : 'text-[#615B53]'
                        }`}
                      >
                        {item.closed ? t.consultation.closedLabel : item.hours}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>

            <p className="mt-6 text-xs leading-relaxed text-[#615B53]">
              {t.consultation.hoursDisclaimer}
            </p>
          </motion.div>

          {/* Right: Interactive Appointment Request Form */}
          <motion.div
            initial={{opacity: 0, y: 20}}
            whileInView={{opacity: 1, y: 0}}
            viewport={{once: true, amount: 0.15}}
            transition={{duration: 0.75, delay: 0.08, ease: [0.16, 1, 0.3, 1]}}
            className="min-w-0 lg:col-span-7"
          >
            <form
              onSubmit={handleSubmit}
              noValidate
              className="rounded-sm border border-[#171513]/12 bg-[#F9F6F1] p-5 sm:p-9"
            >
              {/* Preferred Date Selection (Sunday excluded) */}
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <label
                    htmlFor="consultation-date"
                    className="text-xs font-semibold tracking-[0.12em] text-[#171513] uppercase"
                  >
                    {t.consultation.step1Label}
                  </label>
                  <span className="text-xs text-[#615B53]">
                    {t.consultation.sundaysClosedHint}
                  </span>
                </div>

                <div className="mt-3 grid grid-cols-3 gap-2 sm:grid-cols-6">
                  {upcomingDays.map((day) => {
                    const active = selectedDate === day.iso;
                    return (
                      <button
                        key={day.iso}
                        type="button"
                        onClick={() => handleDateChange(day.iso)}
                        className={`flex min-h-[56px] flex-col items-center justify-center rounded-sm border px-2 py-2 text-center transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9E7B42] ${
                          active
                            ? 'border-[#171513] bg-[#171513] text-[#F9F6F1]'
                            : 'border-[#171513]/12 bg-[#F1ECE3]/55 text-[#171513] hover:border-[#9E7B42]'
                        }`}
                      >
                        <span className="text-[11px] tracking-wide uppercase opacity-75">
                          {day.weekday}
                        </span>
                        <span className="tabular-nums mt-0.5 text-xs font-semibold">
                          {day.dayLabel}
                        </span>
                      </button>
                    );
                  })}
                </div>

                <div className="mt-3 flex min-w-0 flex-col gap-2 sm:flex-row sm:items-center">
                  <div className="relative min-w-0 flex-1">
                    <Calendar className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#615B53]" />
                    <input
                      id="consultation-date"
                      type="date"
                      min={minDateIso}
                      value={selectedDate}
                      onChange={(e) => handleDateChange(e.target.value)}
                      className="tabular-nums min-h-[44px] w-full min-w-0 rounded-sm border border-[#171513]/15 bg-white py-2.5 pr-3.5 pl-10 text-base text-[#171513] focus:border-[#9E7B42] focus:outline-none sm:text-sm"
                    />
                  </div>
                </div>

                {dateError && (
                  <p role="alert" className="mt-2 text-xs font-medium text-[#9A3412]">
                    {dateError}
                  </p>
                )}
              </div>

              {/* Suggested Consultation Time Slots */}
              <div className="mt-7">
                <p className="text-xs font-semibold tracking-[0.12em] text-[#171513] uppercase">
                  {t.consultation.step2Label}
                </p>
                <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-3">
                  {SUGGESTED_TIME_SLOTS.map((slot) => {
                    const active = selectedSlot === slot;
                    return (
                      <button
                        key={slot}
                        type="button"
                        onClick={() => {
                          setSelectedSlot(slot);
                          setPreparedUrl('');
                        }}
                        className={`tabular-nums min-h-[42px] rounded-sm border px-3 py-2 text-xs font-medium whitespace-nowrap transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9E7B42] ${
                          active
                            ? 'border-[#171513] bg-[#171513] text-[#F9F6F1]'
                            : 'border-[#171513]/12 bg-[#F1ECE3]/45 text-[#26221E] hover:border-[#9E7B42]'
                        }`}
                      >
                        {slot}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Consultation Type */}
              <div className="mt-7">
                <p className="text-xs font-semibold tracking-[0.12em] text-[#171513] uppercase">
                  {t.consultation.step3Label}
                </p>
                <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-3">
                  {t.consultation.consultationTypes.map((type, idx) => {
                    const active = consultationTypeIndex === idx;
                    return (
                      <button
                        key={type}
                        type="button"
                        onClick={() => {
                          setConsultationTypeIndex(idx);
                          setPreparedUrl('');
                        }}
                        className={`min-h-[44px] rounded-sm border px-3.5 py-2 text-left text-xs font-medium leading-snug transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9E7B42] ${
                          active
                            ? 'border-[#9E7B42] bg-[#9E7B42]/12 text-[#171513]'
                            : 'border-[#171513]/12 bg-white text-[#615B53] hover:border-[#171513]/35'
                        }`}
                      >
                        {type}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Client Details */}
              <div className="mt-7 grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="booking-name"
                    className="block text-xs font-semibold tracking-[0.12em] text-[#171513] uppercase"
                  >
                    {t.consultation.nameLabel}
                  </label>
                  <input
                    id="booking-name"
                    type="text"
                    required
                    placeholder={t.consultation.namePlaceholder}
                    value={customerName}
                    onChange={(e) => {
                      setCustomerName(e.target.value);
                      setPreparedUrl('');
                    }}
                    className="mt-2 min-h-[44px] w-full rounded-sm border border-[#171513]/15 bg-white px-3.5 py-2.5 text-base text-[#171513] placeholder:text-[#615B53]/60 focus:border-[#9E7B42] focus:outline-none sm:text-sm"
                  />
                </div>

                <div>
                  <label
                    htmlFor="booking-phone"
                    className="block text-xs font-semibold tracking-[0.12em] text-[#171513] uppercase"
                  >
                    {t.consultation.phoneLabel}
                  </label>
                  <input
                    id="booking-phone"
                    type="tel"
                    required
                    placeholder={t.consultation.phonePlaceholder}
                    value={phoneNumber}
                    onChange={(e) => {
                      setPhoneNumber(e.target.value);
                      setPreparedUrl('');
                    }}
                    className="tabular-nums mt-2 min-h-[44px] w-full rounded-sm border border-[#171513]/15 bg-white px-3.5 py-2.5 text-base text-[#171513] placeholder:text-[#615B53]/60 focus:border-[#9E7B42] focus:outline-none sm:text-sm"
                  />
                </div>
              </div>

              <div className="mt-5">
                <label
                  htmlFor="booking-requirements"
                  className="block text-xs font-semibold tracking-[0.12em] text-[#171513] uppercase"
                >
                  {t.consultation.requirementsLabel}
                </label>
                <textarea
                  id="booking-requirements"
                  rows={3}
                  placeholder={t.consultation.requirementsPlaceholder}
                  value={requirements}
                  onChange={(e) => {
                    setRequirements(e.target.value);
                    setPreparedUrl('');
                  }}
                  className="mt-2 w-full rounded-sm border border-[#171513]/15 bg-white px-3.5 py-2.5 text-base text-[#171513] placeholder:text-[#615B53]/60 focus:border-[#9E7B42] focus:outline-none sm:text-sm"
                />
              </div>

              {formError && (
                <p role="alert" className="mt-4 text-sm font-medium text-[#9A3412]">
                  {formError}
                </p>
              )}

              <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <button
                  type="submit"
                  className="inline-flex min-h-[48px] w-full items-center justify-center gap-2.5 rounded-sm bg-[#171513] px-5 py-3.5 text-center text-xs font-semibold tracking-[0.1em] text-[#F9F6F1] uppercase transition-colors duration-200 hover:bg-[#9E7B42] sm:w-auto sm:shrink-0 sm:px-7 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9E7B42]"
                >
                  <MessageCircle className="h-4 w-4 shrink-0" />
                  <span>{t.consultation.submitBtn}</span>
                </button>

                <span className="text-xs text-[#615B53]">
                  {t.consultation.confirmationNote}
                </span>
              </div>

              {preparedUrl && (
                <div className="mt-5 rounded-sm border border-[#9E7B42]/40 bg-[#F1ECE3] p-4 text-sm text-[#171513]">
                  <p className="font-medium">{t.consultation.readyTitle}</p>
                  <p className="mt-1 text-xs text-[#615B53]">
                    {t.consultation.readySubtitle}
                  </p>
                  <a
                    href={preparedUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold tracking-[0.1em] text-[#9E7B42] uppercase underline-offset-4 hover:underline"
                  >
                    <span>{t.consultation.readyLink}</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </div>
              )}
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
});
