import type { Lang } from './site-data';

export type Localized = Record<Lang, string>;

export interface PriceItem {
  name: Localized;
  /** Optional small print, e.g. "per canal". */
  note: Localized;
  /** Numbers as typed by the admin. Empty price = "on request"; "0" = free. */
  price: string;
  priceTo: string;
  /** Show as "from {price}". */
  from: boolean;
}

export interface PriceCategory {
  icon: string;
  name: Localized;
  items: PriceItem[];
}

export interface PriceList {
  currency: string;
  categories: PriceCategory[];
}

export interface PricesText {
  eyebrow: string;
  title: string;
  text: string;
  search: string;
  all: string;
  /** "{p}" is replaced by the amount. */
  from: string;
  free: string;
  onRequest: string;
  ask: string;
  askMessage: string;
  empty: string;
  disclaimer: string;
  ctaTitle: string;
  ctaText: string;
  home: string;
  viewAll: string;
  seo: { title: string; description: string };
}

const L = (ka: string, en: string, ru: string, he: string): Localized => ({ ka, en, ru, he });
const EMPTY = L('', '', '', '');
const item = (name: Localized, price: string, priceTo = '', note: Localized = EMPTY, from = false): PriceItem => ({
  name,
  note,
  price,
  priceTo,
  from,
});

/**
 * Starting price list. These amounts are placeholders for the clinic to replace in the
 * admin panel (Prices tab) before going live.
 */
export const DEFAULT_PRICES: PriceList = {
  currency: '₾',
  categories: [
    {
      icon: 'xray',
      name: L('დიაგნოსტიკა', 'Diagnostics', 'Диагностика', 'אבחון'),
      items: [
        item(L('კონსულტაცია', 'Consultation', 'Консультация', 'ייעוץ'), '0'),
        item(L('პანორამული რენტგენი', 'Panoramic X-ray', 'Панорамный снимок', 'צילום פנורמי'), '30'),
        item(L('ვიზიოგრაფია (1 სურათი)', 'Intraoral X-ray (1 image)', 'Прицельный снимок (1 снимок)', 'צילום רנטגן ממוקד (תמונה אחת)'), '10'),
      ],
    },
    {
      icon: 'tooth',
      name: L('თერაპია', 'Therapy', 'Терапия', 'טיפולי שיניים'),
      items: [
        item(
          L('კარიესის მკურნალობა, ფოტოპოლიმერული ბჟენი', 'Cavity treatment, composite filling', 'Лечение кариеса, светоотверждаемая пломба', 'טיפול בעששת, סתימה מחומר מרוכב'),
          '80',
          '150',
        ),
        item(L('დროებითი ბჟენი', 'Temporary filling', 'Временная пломба', 'סתימה זמנית'), '20'),
      ],
    },
    {
      icon: 'canal',
      name: L('ენდოდონტია', 'Endodontics', 'Эндодонтия', 'טיפולי שורש'),
      items: [
        item(L('არხის მკურნალობა', 'Root canal treatment', 'Лечение канала', 'טיפול שורש'), '100', '', L('1 არხი', 'per canal', 'за 1 канал', 'לתעלה')),
        item(L('არხის ხელახალი მკურნალობა', 'Root canal retreatment', 'Перелечивание канала', 'טיפול שורש חוזר'), '150', '250', L('1 არხი', 'per canal', 'за 1 канал', 'לתעלה')),
      ],
    },
    {
      icon: 'clean',
      name: L('ჰიგიენა', 'Hygiene', 'Гигиена', 'היגיינה'),
      items: [
        item(
          L('პროფესიული წმენდა (ულტრაბგერა + Air Flow)', 'Professional cleaning (ultrasound + Air Flow)', 'Профессиональная чистка (ультразвук + Air Flow)', 'ניקוי מקצועי (אולטרסאונד + Air Flow)'),
          '100',
          '150',
        ),
      ],
    },
    {
      icon: 'sparkle',
      name: L('გათეთრება', 'Whitening', 'Отбеливание', 'הלבנה'),
      items: [item(L('კლინიკური გათეთრება', 'In-office whitening', 'Отбеливание в клинике', 'הלבנה במרפאה'), '400')],
    },
    {
      icon: 'shield',
      name: L('ქირურგია', 'Surgery', 'Хирургия', 'כירורגיה'),
      items: [
        item(L('კბილის ამოღება', 'Tooth extraction', 'Удаление зуба', 'עקירת שן'), '50', '100'),
        item(L('სიბრძნის კბილის ამოღება', 'Wisdom tooth extraction', 'Удаление зуба мудрости', 'עקירת שן בינה'), '150', '300'),
      ],
    },
    {
      icon: 'implant',
      name: L('იმპლანტაცია', 'Implants', 'Имплантация', 'השתלות'),
      items: [item(L('იმპლანტის ჩადგმა', 'Implant placement', 'Установка импланта', 'השתלת שן'), '1200', '2000')],
    },
    {
      icon: 'crown',
      name: L('ორთოპედია', 'Prosthodontics', 'Ортопедия', 'שיקום הפה'),
      items: [
        item(L('მეტალოკერამიკული გვირგვინი', 'Metal-ceramic crown', 'Металлокерамическая коронка', 'כתר מתכת-קרמי'), '350'),
        item(L('ცირკონის გვირგვინი', 'Zirconia crown', 'Коронка из диоксида циркония', 'כתר זירקוניה'), '600'),
        item(L('ვინირი (E.max)', 'Veneer (E.max)', 'Винир (E.max)', 'ציפוי חרסינה (E.max)'), '900'),
      ],
    },
    {
      icon: 'braces',
      name: L('ორთოდონტია', 'Orthodontics', 'Ортодонтия', 'יישור שיניים'),
      items: [
        item(L('მეტალის ბრეკეტები', 'Metal braces', 'Металлические брекеты', 'סמכים מתכתיים (גשר)'), '1200', '', L('1 ყბა', 'one jaw', 'одна челюсть', 'לסת אחת')),
        item(L('ელაინერები', 'Clear aligners', 'Элайнеры', 'קשתיות שקופות'), '3000', '', EMPTY, true),
      ],
    },
    {
      icon: 'child',
      name: L('ბავშვთა სტომატოლოგია', 'Pediatric dentistry', 'Детская стоматология', 'רפואת שיניים לילדים'),
      items: [item(L('სარძევე კბილის ბჟენი', 'Baby tooth filling', 'Пломба на молочный зуб', 'סתימה לשן חלב'), '50', '80')],
    },
  ],
};

export const DEFAULT_PRICES_TEXT: Record<Lang, PricesText> = {
  ka: {
    eyebrow: 'ფასები',
    title: 'მომსახურების ფასები',
    text: 'გამჭვირვალე ფასები ყველა სერვისზე. ზუსტ ღირებულებას ექიმი განსაზღვრავს კონსულტაციის შემდეგ.',
    search: 'მოძებნეთ სერვისი…',
    all: 'ყველა',
    from: '{p}-დან',
    free: 'უფასო',
    onRequest: 'შეთანხმებით',
    ask: 'კითხვა',
    askMessage: 'გამარჯობა! მაინტერესებს: ',
    empty: 'ვერაფერი მოიძებნა',
    disclaimer: 'ფასები საორიენტაციოა და შეიძლება შეიცვალოს. საბოლოო ღირებულება განისაზღვრება კონსულტაციაზე.',
    ctaTitle: 'გაქვთ კითხვა ფასზე?',
    ctaText: 'მოგვწერეთ — გიპასუხებთ მალე.',
    home: 'მთავარი',
    viewAll: 'ყველა ფასის ნახვა',
    seo: {
      title: 'ფასები — DenCity სტომატოლოგიური კლინიკა თბილისში',
      description: 'DenCity-ის ფასები: კონსულტაცია, კარიესის მკურნალობა, არხები, წმენდა, გათეთრება, იმპლანტაცია, გვირგვინები და ბრეკეტები.',
    },
  },
  en: {
    eyebrow: 'Prices',
    title: 'Treatment prices',
    text: 'Clear prices for every service. The exact cost is set by the doctor after a consultation.',
    search: 'Search a service…',
    all: 'All',
    from: 'from {p}',
    free: 'Free',
    onRequest: 'On request',
    ask: 'Ask',
    askMessage: "Hello! I'm interested in: ",
    empty: 'Nothing found',
    disclaimer: 'Prices are indicative and may change. The final cost is confirmed at the consultation.',
    ctaTitle: 'Questions about prices?',
    ctaText: "Message us — we'll reply shortly.",
    home: 'Home',
    viewAll: 'See all prices',
    seo: {
      title: 'Prices — DenCity Dental Clinic in Tbilisi',
      description: 'DenCity prices: consultation, fillings, root canals, cleaning, whitening, implants, crowns and braces.',
    },
  },
  ru: {
    eyebrow: 'Цены',
    title: 'Цены на услуги',
    text: 'Прозрачные цены на все услуги. Точную стоимость врач определит после консультации.',
    search: 'Найти услугу…',
    all: 'Все',
    from: 'от {p}',
    free: 'Бесплатно',
    onRequest: 'По запросу',
    ask: 'Спросить',
    askMessage: 'Здравствуйте! Меня интересует: ',
    empty: 'Ничего не найдено',
    disclaimer: 'Цены ориентировочные и могут меняться. Окончательная стоимость определяется на консультации.',
    ctaTitle: 'Есть вопросы по ценам?',
    ctaText: 'Напишите нам — ответим в ближайшее время.',
    home: 'Главная',
    viewAll: 'Все цены',
    seo: {
      title: 'Цены — стоматология DenCity в Тбилиси',
      description: 'Цены DenCity: консультация, лечение кариеса и каналов, чистка, отбеливание, имплантация, коронки и брекеты.',
    },
  },
  he: {
    eyebrow: 'מחירים',
    title: 'מחירון טיפולים',
    text: 'מחירים שקופים לכל השירותים. העלות המדויקת נקבעת על ידי הרופא לאחר ייעוץ.',
    search: 'חיפוש שירות…',
    all: 'הכול',
    from: 'החל מ־{p}',
    free: 'חינם',
    onRequest: 'לפי בקשה',
    ask: 'לשאול',
    askMessage: 'שלום! אני מתעניין/ת ב: ',
    empty: 'לא נמצאו תוצאות',
    disclaimer: 'המחירים להמחשה בלבד ועשויים להשתנות. העלות הסופית נקבעת בייעוץ.',
    ctaTitle: 'יש לכם שאלה על מחיר?',
    ctaText: 'כתבו לנו — נחזור אליכם בהקדם.',
    home: 'ראשי',
    viewAll: 'לכל המחירים',
    seo: {
      title: 'מחירים — מרפאת השיניים DenCity בטביליסי',
      description: 'מחירי DenCity: ייעוץ, סתימות, טיפולי שורש, ניקוי, הלבנה, השתלות, כתרים ויישור שיניים.',
    },
  },
};
