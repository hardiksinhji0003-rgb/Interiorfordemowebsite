import {useEffect, useMemo, useState} from 'react';
import {motion} from 'motion/react';
import {Calendar, Clock, ExternalLink, MessageCircle} from 'lucide-react';
import {
  CONSULTATION_TYPES,
  STUDIO_HOURS,
  STUDIO_INFO,
  SUGGESTED_TIME_SLOTS,
} from '../data/studioData';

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

function getUpcomingOpenDays(count: number): OpenDayOption[] {
  const days: OpenDayOption[] = [];
  const cursor = new Date();
  cursor.setHours(0, 0, 0, 0);

  // Start from tomorrow so slots are always upcoming
  cursor.setDate(cursor.getDate() + 1);

  while (days.length < count) {
    if (cursor.getDay() !== 0) {
      days.push({
        iso: formatIsoLocal(cursor),
        weekday: cursor.toLocaleDateString('en-IN', {weekday: 'short'}),
        dayLabel: cursor.toLocaleDateString('en-IN', {day: 'numeric', month: 'short'}),
      });
    }
    cursor.setDate(cursor.getDate() + 1);
  }
  return days;
}

export function ConsultationSection({preselectedTopic}: ConsultationSectionProps) {
  const upcomingDays = useMemo(() => getUpcomingOpenDays(6), []);
  const minDateIso = upcomingDays[0]?.iso ?? '';

  const [selectedDate, setSelectedDate] = useState<string>(upcomingDays[0]?.iso ?? '');
  const [selectedSlot, setSelectedSlot] = useState<string>(SUGGESTED_TIME_SLOTS[0]);
  const [consultationType, setConsultationType] = useState<string>(CONSULTATION_TYPES[0]);
  const [customerName, setCustomerName] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [requirements, setRequirements] = useState('');

  const [dateError, setDateError] = useState('');
  const [formError, setFormError] = useState('');
  const [preparedUrl, setPreparedUrl] = useState('');

  useEffect(() => {
    if (preselectedTopic) {
      setRequirements((prev) => {
        const prefix = `Interested in: ${preselectedTopic}. `;
        if (prev.startsWith(prefix)) return prev;
        return `${prefix}${prev}`.trim();
      });
      setPreparedUrl('');
    }
  }, [preselectedTopic]);

  const handleDateChange = (iso: string) => {
    setPreparedUrl('');
    if (isSundayIso(iso)) {
      setDateError('The studio is closed on Sundays. Please select a day from Monday to Saturday.');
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
      setFormError('Please select a preferred date between Monday and Saturday.');
      return;
    }

    if (!customerName.trim()) {
      setFormError('Please enter your full name.');
      return;
    }

    const digitsOnly = phoneNumber.replace(/\D/g, '');
    if (digitsOnly.length < 8) {
      setFormError('Please enter a valid contact phone number.');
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
      className="border-b border-[#171513]/10 bg-[#F1ECE3]/70 py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left: Heading + Verified Working Hours */}
          <motion.div
            initial={{opacity: 0, y: 20}}
            whileInView={{opacity: 1, y: 0}}
            viewport={{once: true, amount: 0.2}}
            transition={{duration: 0.7, ease: [0.16, 1, 0.3, 1]}}
            className="flex flex-col justify-between lg:col-span-5"
          >
            <div>
              <p className="text-xs font-medium tracking-[0.2em] text-[#9E7B42] uppercase">
                Studio Appointment Request
              </p>
              <h2 className="font-editorial text-balance mt-4 text-[clamp(2rem,3.4vw,3.1rem)] font-normal leading-[1.1] tracking-tight text-[#171513]">
                LET&apos;S DESIGN YOUR DREAM SPACE
              </h2>
              <p className="mt-5 text-base leading-relaxed text-[#26221E]">
                Schedule a consultation with Paryavas Design Studio and take the first step
                towards transforming your space.
              </p>

              {/* Studio Working Hours */}
              <div className="mt-10 rounded-sm border border-[#171513]/12 bg-[#F9F6F1] p-6 sm:p-7">
                <div className="flex items-center gap-2.5 border-b border-[#171513]/10 pb-4">
                  <Clock className="h-4 w-4 text-[#9E7B42]" />
                  <h3 className="font-editorial text-2xl font-medium text-[#171513]">
                    Studio Working Hours
                  </h3>
                </div>

                <dl className="mt-4 divide-y divide-[#171513]/8 text-sm">
                  {STUDIO_HOURS.map((item) => (
                    <div
                      key={item.day}
                      className="flex items-center justify-between gap-4 py-2.5"
                    >
                      <dt className="font-medium text-[#26221E]">{item.day}</dt>
                      <dd
                        className={`tabular-nums ${
                          item.closed
                            ? 'font-semibold tracking-wider text-[#9E7B42]'
                            : 'text-[#615B53]'
                        }`}
                      >
                        {item.hours}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>

            <p className="mt-6 text-xs leading-relaxed text-[#615B53]">
              Note: Time slots shown here are suggested consultation windows, not live
              real-time calendar availability. Every request is submitted via WhatsApp and
              confirmed directly by Paryavas Design Studio.
            </p>
          </motion.div>

          {/* Right: Interactive Appointment Request Form */}
          <motion.div
            initial={{opacity: 0, y: 20}}
            whileInView={{opacity: 1, y: 0}}
            viewport={{once: true, amount: 0.15}}
            transition={{duration: 0.75, delay: 0.08, ease: [0.16, 1, 0.3, 1]}}
            className="lg:col-span-7"
          >
            <form
              onSubmit={handleSubmit}
              noValidate
              className="rounded-sm border border-[#171513]/12 bg-[#F9F6F1] p-6 sm:p-9"
            >
              {/* Preferred Date Selection (Sunday excluded) */}
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <label
                    htmlFor="consultation-date"
                    className="text-xs font-semibold tracking-[0.14em] text-[#171513] uppercase"
                  >
                    1. Select Preferred Date (Mon – Sat)
                  </label>
                  <span className="text-xs text-[#615B53]">Sundays closed</span>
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

                <div className="mt-3 flex flex-col gap-2 sm:flex-row sm:items-center">
                  <div className="relative flex-1">
                    <Calendar className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#615B53]" />
                    <input
                      id="consultation-date"
                      type="date"
                      min={minDateIso}
                      value={selectedDate}
                      onChange={(e) => handleDateChange(e.target.value)}
                      className="tabular-nums min-h-[44px] w-full rounded-sm border border-[#171513]/15 bg-white py-2.5 pr-3.5 pl-10 text-sm text-[#171513] focus:border-[#9E7B42] focus:outline-none"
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
                <p className="text-xs font-semibold tracking-[0.14em] text-[#171513] uppercase">
                  2. Select Suggested Consultation Time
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
                <p className="text-xs font-semibold tracking-[0.14em] text-[#171513] uppercase">
                  3. Consultation Type
                </p>
                <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-3">
                  {CONSULTATION_TYPES.map((type) => {
                    const active = consultationType === type;
                    return (
                      <button
                        key={type}
                        type="button"
                        onClick={() => {
                          setConsultationType(type);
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
                    className="block text-xs font-semibold tracking-[0.14em] text-[#171513] uppercase"
                  >
                    Your Name
                  </label>
                  <input
                    id="booking-name"
                    type="text"
                    required
                    placeholder="Full name"
                    value={customerName}
                    onChange={(e) => {
                      setCustomerName(e.target.value);
                      setPreparedUrl('');
                    }}
                    className="mt-2 min-h-[44px] w-full rounded-sm border border-[#171513]/15 bg-white px-3.5 py-2.5 text-sm text-[#171513] placeholder:text-[#615B53]/60 focus:border-[#9E7B42] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="booking-phone"
                    className="block text-xs font-semibold tracking-[0.14em] text-[#171513] uppercase"
                  >
                    Phone Number
                  </label>
                  <input
                    id="booking-phone"
                    type="tel"
                    required
                    placeholder="+91 98XXX XXXXX"
                    value={phoneNumber}
                    onChange={(e) => {
                      setPhoneNumber(e.target.value);
                      setPreparedUrl('');
                    }}
                    className="tabular-nums mt-2 min-h-[44px] w-full rounded-sm border border-[#171513]/15 bg-white px-3.5 py-2.5 text-sm text-[#171513] placeholder:text-[#615B53]/60 focus:border-[#9E7B42] focus:outline-none"
                  />
                </div>
              </div>

              <div className="mt-5">
                <label
                  htmlFor="booking-requirements"
                  className="block text-xs font-semibold tracking-[0.14em] text-[#171513] uppercase"
                >
                  Project Requirements
                </label>
                <textarea
                  id="booking-requirements"
                  rows={3}
                  placeholder="Share property type (residence, villa, kitchen, commercial office), approximate area, and timeline..."
                  value={requirements}
                  onChange={(e) => {
                    setRequirements(e.target.value);
                    setPreparedUrl('');
                  }}
                  className="mt-2 w-full rounded-sm border border-[#171513]/15 bg-white px-3.5 py-2.5 text-sm text-[#171513] placeholder:text-[#615B53]/60 focus:border-[#9E7B42] focus:outline-none"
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
                  className="inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-sm bg-[#171513] px-7 py-3.5 text-xs font-semibold tracking-[0.14em] text-[#F9F6F1] uppercase whitespace-nowrap shrink-0 transition-colors duration-200 hover:bg-[#9E7B42] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9E7B42]"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>Request via WhatsApp</span>
                </button>

                <span className="text-xs text-[#615B53]">
                  Studio confirmation sent via WhatsApp or call.
                </span>
              </div>

              {preparedUrl && (
                <div className="mt-5 rounded-sm border border-[#9E7B42]/40 bg-[#F1ECE3] p-4 text-sm text-[#171513]">
                  <p className="font-medium">
                    Your consultation request has been formatted for WhatsApp.
                  </p>
                  <p className="mt-1 text-xs text-[#615B53]">
                    Please send the pre-filled message in WhatsApp so the studio can confirm
                    your requested time slot.
                  </p>
                  <a
                    href={preparedUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold tracking-[0.1em] text-[#9E7B42] uppercase underline-offset-4 hover:underline"
                  >
                    <span>Open Pre-Filled WhatsApp Message</span>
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
}
