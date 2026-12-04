export type LanguageCode = 'en' | 'gu' | 'hi';

export interface LanguageOption {
  code: LanguageCode;
  nativeLabel: string;
  shortLabel: string;
  englishName: string;
}

export const SUPPORTED_LANGUAGES: LanguageOption[] = [
  {code: 'en', nativeLabel: 'English', shortLabel: 'EN', englishName: 'English'},
  {code: 'gu', nativeLabel: 'ગુજરાતી', shortLabel: 'GU', englishName: 'Gujarati'},
  {code: 'hi', nativeLabel: 'हिन्दी', shortLabel: 'HI', englishName: 'Hindi'},
];

export interface TranslationBundle {
  nav: {
    about: string;
    services: string;
    portfolio: string;
    transformations: string;
    contact: string;
    bookConsultation: string;
    languageLabel: string;
    openMenu: string;
    closeMenu: string;
  };
  hero: {
    kicker: string;
    headlineLine1: string;
    headlineLine2: string;
    subtitle: string;
    primaryCta: string;
    secondaryCta: string;
    slides: {
      doubleHeight: string;
      livingStaircase: string;
      courtyardEntry: string;
    };
  };
  about: {
    kicker: string;
    heading: string;
    leadParagraph: string;
    bodyParagraph: string;
    pillars: {
      title: string;
      detail: string;
    }[];
    atelierGallery: Record<
      'atelier-conference' | 'atelier-boards' | 'atelier-partition' | 'atelier-workstation',
      {title: string; caption: string}
    >;
  };
  founder: {
    kicker: string;
    role: string;
    quote: string;
    bio: string;
    directContactLabel: string;
    callBtn: string;
    whatsappBtn: string;
    instagramBtn: string;
  };
  services: {
    kicker: string;
    heading: string;
    subtitle: string;
    discussBtn: string;
    inquireBtn: string;
    items: Record<
      string,
      {title: string; scope: string; description: string; deliverables: string}
    >;
  };
  portfolio: {
    kicker: string;
    heading: string;
    subtitle: string;
    categories: {
      All: string;
      'Living & Lounges': string;
      'Dining & Kitchens': string;
      'Architecture & Facades': string;
      'Space Planning & 3D': string;
      'Inside Our Studio': string;
    };
    materialLabel: string;
    discussSimilarBtn: string;
    closeLightbox: string;
    prevWork: string;
    nextWork: string;
    items: Record<
      string,
      {title: string; palette: string; conceptNote: string; badgeLabel: string}
    >;
  };
  transformations: {
    kicker: string;
    heading: string;
    subtitle: string;
    beforeBadge: string;
    afterBadge: string;
    beforeRatioLabel: string;
    afterRatioLabel: string;
    pairs: Record<
      string,
      {
        label: string;
        title: string;
        subtitle: string;
        beforeCaption: string;
        afterCaption: string;
      }
    >;
  };
  process: {
    kicker: string;
    heading: string;
    subtitle: string;
    steps: {
      number: string;
      title: string;
      description: string;
    }[];
    axonometricKicker: string;
    axonometricTitle: string;
    axonometricCaption: string;
  };
  values: {
    kicker: string;
    heading: string;
    subtitle: string;
    items: {
      number: string;
      title: string;
      description: string;
    }[];
  };
  consultation: {
    kicker: string;
    heading: string;
    subtitle: string;
    hoursTitle: string;
    hoursDisclaimer: string;
    days: Record<string, string>;
    closedLabel: string;
    step1Label: string;
    sundaysClosedHint: string;
    sundayError: string;
    step2Label: string;
    step3Label: string;
    consultationTypes: readonly [string, string, string];
    nameLabel: string;
    namePlaceholder: string;
    phoneLabel: string;
    phonePlaceholder: string;
    requirementsLabel: string;
    requirementsPlaceholder: string;
    interestedPrefix: string;
    validationDate: string;
    validationName: string;
    validationPhone: string;
    submitBtn: string;
    confirmationNote: string;
    readyTitle: string;
    readySubtitle: string;
    readyLink: string;
  };
  instagram: {
    kickerPrefix: string;
    heading: string;
    subtitle: string;
    followBtn: string;
    items: Record<'ig-1' | 'ig-2' | 'ig-3' | 'ig-4', {caption: string; category: string}>;
  };
  contact: {
    kicker: string;
    heading: string;
    founderLabel: string;
    addressLabel: string;
    phoneLabel: string;
    callBtn: string;
    whatsappBtn: string;
    mapsBtn: string;
    instagramBtn: string;
    founderInstagramBtn: string;
    formTitle: string;
    formSubtitle: string;
    nameLabel: string;
    namePlaceholder: string;
    phoneInputLabel: string;
    phonePlaceholder: string;
    spaceCategoryLabel: string;
    spaceCategories: readonly string[];
    detailsLabel: string;
    detailsPlaceholder: string;
    validationName: string;
    validationPhone: string;
    validationMessage: string;
    submitBtn: string;
    readyTitle: string;
    readyLink: string;
  };
  footer: {
    about: string;
    services: string;
    portfolio: string;
    transformations: string;
    consultation: string;
    contact: string;
    rightsReserved: string;
    hoursSummary: string;
  };
  floatingWhatsapp: {
    label: string;
    ariaLabel: string;
  };
}
