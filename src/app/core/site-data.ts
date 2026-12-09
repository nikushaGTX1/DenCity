import { DEFAULT_PRICES, DEFAULT_PRICES_TEXT, Localized, PriceList, PricesText } from './prices-data';
import { DEFAULT_DOCTORS, DEFAULT_DOCTORS_TEXT, Doctor, DoctorsText } from './doctors-data';

export type Lang = 'ka' | 'en' | 'ru' | 'he';
export const LANGS: Lang[] = ['ka', 'en', 'ru', 'he'];
export const RTL_LANGS: Lang[] = ['he'];
export type Span = '' | 'tall' | 'wide' | 'big';

export interface IconCard {
  icon: string;
  title: string;
  text: string;
}

export interface Content {
  nav: { services: string; prices: string; doctors: string; clinic: string; why: string; contact: string; book: string };
  hero: {
    eyebrow: string;
    title1: string;
    title2: string;
    text: string;
    cta: string;
    call: string;
    badges: string[];
    card: string;
  };
  services: { eyebrow: string; title: string; text: string; items: IconCard[] };
  clinic: { eyebrow: string; title: string; text: string };
  quote: string;
  why: { eyebrow: string; title: string; items: IconCard[]; steps: string[] };
  contact: {
    eyebrow: string;
    title: string;
    text: string;
    whatsapp: string;
    viber: string;
    call: string;
    message: string;
    phone: string;
    hours: string;
    hoursValue: string;
    address: string;
    addressValue: string;
    follow: string;
    directions: string;
  };
  footer: { tagline: string; rights: string };
  /** Browser tab title and the text Google / Facebook show for the page. */
  seo: { title: string; description: string };
  /** Texts of the /prices page. */
  pricesPage: PricesText;
  /** Texts of the /doctors page and the home preview. */
  doctorsPage: DoctorsText;
  /** "Results of our treatments" section on the home page. */
  results: { eyebrow: string; title: string; text: string; before: string; after: string };
  /** "Injectable aesthetics" section on the home page. */
  aesthetics: {
    eyebrow: string;
    title: string;
    text: string;
    listTitle: string;
    list: string[];
    cta: string;
    /** Ready WhatsApp message for the consultation button. */
    message: string;
  };
}

export interface Settings {
  phone: string;
  whatsapp: string;
  viber: string;
  instagram: string;
  /** The doctor's personal Instagram, shown next to the clinic's. */
  instagramDoctor: string;
  facebook: string;
  tiktok: string;
  mapEmbed: string;
  /** Link opened by "Open in Google Maps" and by clicking the address. */
  mapLink: string;
  streetAddress: string;
  opens: string;
  closes: string;
  metaPixelId: string;
  googleTagId: string;
}

export interface SiteImages {
  hero: string;
  storefront: string;
  quote: string;
  /** Which of the slots above hold a video instead of a photo. */
  kinds?: Partial<Record<'hero' | 'storefront' | 'quote', 'video'>>;
}

export interface GalleryItem {
  src: string;
  span: Span;
  /** Set for uploaded videos; photos leave it out. */
  kind?: 'video';
}

export interface SiteData {
  content: Record<Lang, Content>;
  settings: Settings;
  images: SiteImages;
  gallery: GalleryItem[];
  prices: PriceList;
  /** Treatment result photos; the home page section is hidden while this is empty. */
  results: ResultCase[];
  doctors: Doctor[];
}

export interface ResultCase {
  before: string;
  after: string;
  title: Localized;
}

/** Stroke-only line icons on a 24x24 grid, picked by key in the admin panel. */
export const ICONS: Record<string, string> = {
  tooth:
    'M7 3c-2.5 0-4 2-4 4.5 0 3 1.2 5 2 8 .6 2.5 1 5.5 2.5 5.5S9.5 17 12 17s3 4 4.5 4 1.9-3 2.5-5.5c.8-3 2-5 2-8C21 5 19.5 3 17 3c-2 0-3 1-5 1S9 3 7 3Z',
  canal: 'M12 3v18M8 7c0 4 1.5 9 4 14M16 7c0 4-1.5 9-4 14M6 3h12',
  implant: 'M8 3h8l-1 5H9L8 3ZM9 10h6M9.5 13h5M10 16h4M11 19h2',
  crown: 'M4 18h16M5 18 3.5 8l5 3.5L12 5l3.5 6.5 5-3.5L19 18',
  braces: 'M3 9h18M3 15h18M6 6v12M12 6v12M18 6v12',
  sparkle:
    'M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3ZM19 16l.7 2 2 .7-2 .7-.7 2-.7-2-2-.7 2-.7.7-2Z',
  clean: 'M4 20 14 10M14 10l3-6 3 3-6 3ZM5 13l1-2M8 16l-2 1',
  child: 'M12 8a3 3 0 1 0 0-6 3 3 0 0 0 0 6ZM6 22v-5a6 6 0 0 1 12 0v5M9 14l3 3 3-3',
  doctor: 'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8ZM4 21a8 8 0 0 1 16 0M12 15v4M10 17h4',
  device: 'M4 5h16v10H4zM8 20h8M12 15v5',
  shield: 'M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6l-8-3ZM9 12l2 2 4-4',
  heart: 'M12 20s-7-4.5-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.5-7 10-7 10Z',
  xray: 'M4 4h16v16H4zM12 7v10M9 9h6M9 12h6M9 15h6',
  smile: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18ZM8 14s1.5 2 4 2 4-2 4-2M9 9h.01M15 9h.01',
  star: 'M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9L12 3Z',
  clock: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18ZM12 7v5l3 2',
};

const card = (icon: string, title: string, text: string): IconCard => ({ icon, title, text });

export const DEFAULTS: SiteData = {
  content: {
    ka: {
      nav: { services: 'სერვისები', prices: 'ფასები', doctors: 'ექიმები', clinic: 'კლინიკა', why: 'რატომ ჩვენ', contact: 'კონტაქტი', book: 'ჩაწერა' },
      hero: {
        eyebrow: 'სტომატოლოგიური კლინიკა',
        title1: 'თქვენი ღიმილი —',
        title2: 'ჩვენი ხელოვნება',
        text: 'თანამედროვე აღჭურვილობა, გამოცდილი ექიმები და კომფორტული გარემო — ყველაფერი ერთ სივრცეში, თქვენი ჯანსაღი და ლამაზი ღიმილისთვის.',
        cta: 'ვიზიტის დაჯავშნა',
        call: 'დაგვირეკეთ',
        badges: ['უმტკივნეულო მკურნალობა', 'სრული სტერილიზაცია', 'თანამედროვე ტექნოლოგიები'],
        card: 'ჩაწერა ტელეფონით',
      },
      services: {
        eyebrow: 'რას გთავაზობთ',
        title: 'ჩვენი სერვისები',
        text: 'სრული სტომატოლოგიური მომსახურება ერთ კლინიკაში — პროფილაქტიკიდან ესთეტიკამდე.',
        items: [
          card('tooth', 'თერაპია', 'კარიესის მკურნალობა და ესთეტიკური ბჟენი თანამედროვე მასალებით.'),
          card('canal', 'ენდოდონტია', 'არხების მკურნალობა მაღალი სიზუსტით და მინიმალური დისკომფორტით.'),
          card('implant', 'იმპლანტაცია', 'დაკარგული კბილის სანდო აღდგენა ხარისხიანი იმპლანტებით.'),
          card('crown', 'ორთოპედია', 'გვირგვინები, ვინირები და პროთეზირება ბუნებრივი შედეგით.'),
          card('braces', 'ორთოდონტია', 'თანკბილვის კორექცია ბრეკეტებითა და ელაინერებით.'),
          card('sparkle', 'გათეთრება', 'პროფესიული გათეთრება და ღიმილის ესთეტიკური დიზაინი.'),
          card('clean', 'პროფესიული წმენდა', 'ნადებისა და ქვის მოცილება, პოლირება და პროფილაქტიკა.'),
          card('child', 'ბავშვთა სტომატოლოგია', 'მზრუნველი და მშვიდი მიდგომა პატარა პაციენტებისთვის.'),
        ],
      },
      clinic: {
        eyebrow: 'ინტერიერი',
        title: 'ჩვენი კლინიკა',
        text: 'სივრცე, სადაც სისუფთავე, სიმშვიდე და ელეგანტურობა ერთმანეთს ხვდება.',
      },
      quote: 'ღიმილი ყველაზე ლამაზი სამკაულია, რომელსაც ყოველდღე ატარებთ.',
      why: {
        eyebrow: 'უპირატესობები',
        title: 'რატომ DenCity?',
        items: [
          card('doctor', 'გამოცდილი ექიმები', 'სპეციალისტები, რომლებიც მუდმივად იხვეწებიან და ზრუნავენ თითოეულ პაციენტზე.'),
          card('device', 'თანამედროვე აპარატურა', 'უახლესი დანადგარები ზუსტი დიაგნოსტიკისა და მკურნალობისთვის.'),
          card('shield', 'უსაფრთხოება', 'ინსტრუმენტების სრული სტერილიზაცია საერთაშორისო სტანდარტებით.'),
          card('heart', 'კომფორტი', 'მყუდრო გარემო და ინდივიდუალური მიდგომა პირველივე ვიზიტიდან.'),
        ],
        steps: ['კონსულტაცია', 'დიაგნოსტიკა', 'მკურნალობის გეგმა', 'ლამაზი ღიმილი'],
      },
      contact: {
        eyebrow: 'დაგვიკავშირდით',
        title: 'ჩაეწერეთ ვიზიტზე',
        text: 'მოგვწერეთ WhatsApp-ში ან Viber-ში, ან დაგვირეკეთ — ადმინისტრატორი შეგირჩევთ თქვენთვის მოსახერხებელ დროს.',
        whatsapp: 'მოგვწერეთ WhatsApp-ში',
        viber: 'მოგვწერეთ Viber-ში',
        call: 'დაგვირეკეთ',
        message: 'გამარჯობა! მსურს ვიზიტზე ჩაწერა.',
        phone: 'ტელეფონი',
        hours: 'სამუშაო საათები',
        hoursValue: 'ორშ – შაბ: 11:00 – 19:00',
        address: 'მისამართი',
        addressValue: 'ელიზბარ მინდელის ქ. 7ბ, თბილისი',
        follow: 'გამოგვყევით',
        directions: 'Google Maps-ში გახსნა',
      },
      footer: { tagline: 'სტომატოლოგიური კლინიკა', rights: 'ყველა უფლება დაცულია.' },
      seo: {
        title: 'DenCity — სტომატოლოგიური კლინიკა თბილისში',
        description: 'DenCity — თანამედროვე სტომატოლოგიური კლინიკა თბილისში: თერაპია, იმპლანტაცია, ორთოდონტია, გათეთრება. ჩაეწერეთ WhatsApp-ით ან Viber-ით.',
      },
      pricesPage: DEFAULT_PRICES_TEXT.ka,
      doctorsPage: DEFAULT_DOCTORS_TEXT.ka,
      aesthetics: {
        eyebrow: 'Injectable Aesthetics',
        title: 'ინექციური კოსმეტოლოგია',
        text: 'ინექციური კოსმეტოლოგია აერთიანებს თანამედროვე ესთეტიკურ პროცედურებს, რომლებიც მიმართულია სახის ბუნებრივი სილამაზის შენარჩუნების, კანის ხარისხის გაუმჯობესებისა და ასაკობრივი ცვლილებების კორექციისკენ. თითოეული პროცედურა ინდივიდუალურად იგეგმება პაციენტის საჭიროებებისა და სახის ანატომიური თავისებურებების გათვალისწინებით.',
        listTitle: 'ჩვენი მომსახურება',
        list: [
          'ბოტულინოთერაპია',
          'ტუჩის კონტურირება და მოცულობის კორექცია',
          'სახის კონტურული პლასტიკა',
          'ჰიალურონის მჟავის ფილერები',
          'ბიორევიტალიზაცია',
          'მეზოთერაპია',
          'კანის ხარისხისა და ელასტიკურობის გაუმჯობესება',
        ],
        cta: 'კონსულტაციაზე ჩაწერა',
        message: 'გამარჯობა! მაინტერესებს ინექციური კოსმეტოლოგია.',
      },
      results: {
        eyebrow: 'შედეგები',
        title: 'ჩვენ მიერ შესრულებული მკურნალობის შედეგები',
        text: 'რეალური პაციენტები, რეალური შედეგები. გადაწიეთ ხაზი, რომ შეადაროთ „მანამდე“ და „შემდეგ“.',
        before: 'მანამდე',
        after: 'შემდეგ',
      },
    },
    en: {
      nav: { services: 'Services', prices: 'Prices', doctors: 'Doctors', clinic: 'Clinic', why: 'Why us', contact: 'Contact', book: 'Book' },
      hero: {
        eyebrow: 'Dental Clinic',
        title1: 'Your smile —',
        title2: 'our craft',
        text: 'Modern equipment, experienced doctors and a calm, comfortable space — everything in one place for a healthy, beautiful smile.',
        cta: 'Book a visit',
        call: 'Call us',
        badges: ['Pain-free treatment', 'Full sterilization', 'Modern technology'],
        card: 'Book by phone',
      },
      services: {
        eyebrow: 'What we offer',
        title: 'Our services',
        text: 'Complete dental care under one roof — from prevention to aesthetics.',
        items: [
          card('tooth', 'Therapy', 'Cavity treatment and aesthetic fillings with modern materials.'),
          card('canal', 'Endodontics', 'Precise root canal treatment with minimal discomfort.'),
          card('implant', 'Implants', 'Reliable tooth replacement with high-quality implants.'),
          card('crown', 'Prosthodontics', 'Crowns, veneers and dentures with natural-looking results.'),
          card('braces', 'Orthodontics', 'Bite correction with braces and clear aligners.'),
          card('sparkle', 'Whitening', 'Professional whitening and aesthetic smile design.'),
          card('clean', 'Hygiene', 'Plaque and tartar removal, polishing and prevention.'),
          card('child', 'Pediatric care', 'A gentle, caring approach for our youngest patients.'),
        ],
      },
      clinic: { eyebrow: 'Interior', title: 'Our clinic', text: 'A space where cleanliness, calm and elegance meet.' },
      quote: 'A smile is the most beautiful jewel you wear every day.',
      why: {
        eyebrow: 'Advantages',
        title: 'Why DenCity?',
        items: [
          card('doctor', 'Experienced doctors', 'Specialists who keep learning and care about every patient.'),
          card('device', 'Modern equipment', 'The latest units for accurate diagnostics and treatment.'),
          card('shield', 'Safety', 'Full instrument sterilization to international standards.'),
          card('heart', 'Comfort', 'A cozy atmosphere and a personal approach from the first visit.'),
        ],
        steps: ['Consultation', 'Diagnostics', 'Treatment plan', 'Beautiful smile'],
      },
      contact: {
        eyebrow: 'Get in touch',
        title: 'Book an appointment',
        text: 'Message us on WhatsApp or Viber, or give us a call — our administrator will find a time that suits you.',
        whatsapp: 'Message on WhatsApp',
        viber: 'Message on Viber',
        call: 'Call us',
        message: 'Hello! I would like to book a visit.',
        phone: 'Phone',
        hours: 'Working hours',
        hoursValue: 'Mon – Sat: 11:00 – 19:00',
        address: 'Address',
        addressValue: '7b Elizbar Mindeli St, Tbilisi',
        follow: 'Follow us',
        directions: 'Open in Google Maps',
      },
      footer: { tagline: 'Dental Clinic', rights: 'All rights reserved.' },
      seo: {
        title: 'DenCity — Dental Clinic in Tbilisi',
        description: 'DenCity is a modern dental clinic in Tbilisi: fillings, implants, orthodontics and whitening. Book via WhatsApp or Viber.',
      },
      pricesPage: DEFAULT_PRICES_TEXT.en,
      doctorsPage: DEFAULT_DOCTORS_TEXT.en,
      aesthetics: {
        eyebrow: 'Injectable Aesthetics',
        title: 'Injectable aesthetics',
        text: 'Injectable aesthetics brings together modern cosmetic procedures aimed at preserving the face\'s natural beauty, improving skin quality and correcting age-related changes. Every procedure is planned individually, based on the patient\'s needs and facial anatomy.',
        listTitle: 'Our services',
        list: [
          'Botulinum toxin treatment',
          'Lip enhancement — contouring and volume',
          'Facial contouring',
          'Hyaluronic acid fillers',
          'Biorevitalization',
          'Mesotherapy',
          'Skin quality and elasticity improvement',
        ],
        cta: 'Book a consultation',
        message: 'Hello! I\'m interested in injectable aesthetics.',
      },
      results: {
        eyebrow: 'Results',
        title: 'Results of our treatments',
        text: 'Real patients, real results. Drag the line to compare before and after.',
        before: 'Before',
        after: 'After',
      },
    },
    ru: {
      nav: { services: 'Услуги', prices: 'Цены', doctors: 'Врачи', clinic: 'Клиника', why: 'Почему мы', contact: 'Контакты', book: 'Записаться' },
      hero: {
        eyebrow: 'Стоматологическая клиника',
        title1: 'Ваша улыбка —',
        title2: 'наше искусство',
        text: 'Современное оборудование, опытные врачи и комфортная атмосфера — всё в одном месте для вашей здоровой и красивой улыбки.',
        cta: 'Записаться на приём',
        call: 'Позвонить',
        badges: ['Безболезненное лечение', 'Полная стерилизация', 'Современные технологии'],
        card: 'Запись по телефону',
      },
      services: {
        eyebrow: 'Что мы предлагаем',
        title: 'Наши услуги',
        text: 'Полный спектр стоматологических услуг в одной клинике — от профилактики до эстетики.',
        items: [
          card('tooth', 'Терапия', 'Лечение кариеса и эстетические пломбы из современных материалов.'),
          card('canal', 'Эндодонтия', 'Точное лечение каналов с минимальным дискомфортом.'),
          card('implant', 'Имплантация', 'Надёжное восстановление утраченных зубов качественными имплантами.'),
          card('crown', 'Ортопедия', 'Коронки, виниры и протезирование с естественным результатом.'),
          card('braces', 'Ортодонтия', 'Исправление прикуса брекетами и элайнерами.'),
          card('sparkle', 'Отбеливание', 'Профессиональное отбеливание и эстетический дизайн улыбки.'),
          card('clean', 'Профессиональная чистка', 'Удаление налёта и зубного камня, полировка и профилактика.'),
          card('child', 'Детская стоматология', 'Бережный и спокойный подход к маленьким пациентам.'),
        ],
      },
      clinic: {
        eyebrow: 'Интерьер',
        title: 'Наша клиника',
        text: 'Пространство, где встречаются чистота, спокойствие и элегантность.',
      },
      quote: 'Улыбка — самое красивое украшение, которое вы носите каждый день.',
      why: {
        eyebrow: 'Преимущества',
        title: 'Почему DenCity?',
        items: [
          card('doctor', 'Опытные врачи', 'Специалисты, которые постоянно совершенствуются и заботятся о каждом пациенте.'),
          card('device', 'Современное оборудование', 'Новейшие установки для точной диагностики и лечения.'),
          card('shield', 'Безопасность', 'Полная стерилизация инструментов по международным стандартам.'),
          card('heart', 'Комфорт', 'Уютная атмосфера и индивидуальный подход с первого визита.'),
        ],
        steps: ['Консультация', 'Диагностика', 'План лечения', 'Красивая улыбка'],
      },
      contact: {
        eyebrow: 'Свяжитесь с нами',
        title: 'Запишитесь на приём',
        text: 'Напишите нам в WhatsApp или Viber либо позвоните — администратор подберёт удобное для вас время.',
        whatsapp: 'Написать в WhatsApp',
        viber: 'Написать в Viber',
        call: 'Позвонить',
        message: 'Здравствуйте! Хочу записаться на приём.',
        phone: 'Телефон',
        hours: 'Часы работы',
        hoursValue: 'Пн – Сб: 11:00 – 19:00',
        address: 'Адрес',
        addressValue: 'ул. Элизбара Миндели, 7б, Тбилиси',
        follow: 'Мы в соцсетях',
        directions: 'Открыть в Google Maps',
      },
      footer: { tagline: 'Стоматологическая клиника', rights: 'Все права защищены.' },
      seo: {
        title: 'DenCity — стоматологическая клиника в Тбилиси',
        description: 'DenCity — современная стоматология в Тбилиси: лечение, имплантация, ортодонтия, отбеливание. Запись через WhatsApp или Viber.',
      },
      pricesPage: DEFAULT_PRICES_TEXT.ru,
      doctorsPage: DEFAULT_DOCTORS_TEXT.ru,
      aesthetics: {
        eyebrow: 'Injectable Aesthetics',
        title: 'Инъекционная косметология',
        text: 'Инъекционная косметология объединяет современные эстетические процедуры, направленные на сохранение естественной красоты лица, улучшение качества кожи и коррекцию возрастных изменений. Каждая процедура планируется индивидуально — с учётом потребностей пациента и анатомических особенностей лица.',
        listTitle: 'Наши услуги',
        list: [
          'Ботулинотерапия',
          'Контурная пластика и увеличение объёма губ',
          'Контурная пластика лица',
          'Филлеры на основе гиалуроновой кислоты',
          'Биоревитализация',
          'Мезотерапия',
          'Улучшение качества и эластичности кожи',
        ],
        cta: 'Записаться на консультацию',
        message: 'Здравствуйте! Меня интересует инъекционная косметология.',
      },
      results: {
        eyebrow: 'Результаты',
        title: 'Результаты нашего лечения',
        text: 'Реальные пациенты — реальные результаты. Передвиньте линию, чтобы сравнить «до» и «после».',
        before: 'До',
        after: 'После',
      },
    },
    he: {
      nav: { services: 'שירותים', prices: 'מחירים', doctors: 'רופאים', clinic: 'המרפאה', why: 'למה אנחנו', contact: 'צור קשר', book: 'קביעת תור' },
      hero: {
        eyebrow: 'מרפאת שיניים',
        title1: 'החיוך שלכם —',
        title2: 'האומנות שלנו',
        text: 'ציוד מתקדם, רופאים מנוסים ואווירה נעימה — הכול במקום אחד, בשביל חיוך בריא ויפה.',
        cta: 'לקביעת תור',
        call: 'התקשרו אלינו',
        badges: ['טיפול ללא כאב', 'עיקור מלא', 'טכנולוגיה מתקדמת'],
        card: 'קביעת תור בטלפון',
      },
      services: {
        eyebrow: 'מה אנחנו מציעים',
        title: 'השירותים שלנו',
        text: 'מגוון מלא של טיפולי שיניים במרפאה אחת — ממניעה ועד אסתטיקה.',
        items: [
          card('tooth', 'טיפולי שיניים', 'טיפול בעששת וסתימות אסתטיות מחומרים מתקדמים.'),
          card('canal', 'טיפולי שורש', 'טיפול שורש מדויק עם מינימום אי-נוחות.'),
          card('implant', 'השתלות', 'שיקום אמין של שיניים חסרות בעזרת שתלים איכותיים.'),
          card('crown', 'שיקום הפה', 'כתרים, ציפויים ותותבות עם מראה טבעי.'),
          card('braces', 'יישור שיניים', 'תיקון הסגר בעזרת גשר או קשתיות שקופות.'),
          card('sparkle', 'הלבנה', 'הלבנה מקצועית ועיצוב חיוך אסתטי.'),
          card('clean', 'ניקוי מקצועי', 'הסרת רובד ואבנית, הברקה ומניעה.'),
          card('child', 'רפואת שיניים לילדים', 'גישה רגישה ורגועה למטופלים הצעירים.'),
        ],
      },
      clinic: {
        eyebrow: 'עיצוב פנים',
        title: 'המרפאה שלנו',
        text: 'מקום שבו ניקיון, שקט ואלגנטיות נפגשים.',
      },
      quote: 'החיוך הוא התכשיט היפה ביותר שאתם עונדים כל יום.',
      why: {
        eyebrow: 'היתרונות שלנו',
        title: 'למה DenCity?',
        items: [
          card('doctor', 'רופאים מנוסים', 'מומחים שמתמקצעים כל הזמן ודואגים לכל מטופל.'),
          card('device', 'ציוד מתקדם', 'מכשור חדיש לאבחון וטיפול מדויקים.'),
          card('shield', 'בטיחות', 'עיקור מלא של כל הכלים לפי תקנים בינלאומיים.'),
          card('heart', 'נוחות', 'אווירה נעימה ויחס אישי כבר מהביקור הראשון.'),
        ],
        steps: ['ייעוץ', 'אבחון', 'תוכנית טיפול', 'חיוך יפה'],
      },
      contact: {
        eyebrow: 'צרו קשר',
        title: 'קביעת תור',
        text: 'כתבו לנו בוואטסאפ או בוויבר, או פשוט התקשרו — המזכירות תתאים לכם מועד נוח.',
        whatsapp: 'כתבו לנו בוואטסאפ',
        viber: 'כתבו לנו בוויבר',
        call: 'התקשרו אלינו',
        message: 'שלום! אני רוצה לקבוע תור.',
        phone: 'טלפון',
        hours: 'שעות פעילות',
        hoursValue: 'שני – שבת: \u206611:00 – 19:00\u2069',
        address: 'כתובת',
        addressValue: 'רחוב אליזבר מינדלי 7b, טביליסי',
        follow: 'עקבו אחרינו',
        directions: 'פתיחה ב-Google Maps',
      },
      footer: { tagline: 'מרפאת שיניים', rights: 'כל הזכויות שמורות.' },
      seo: {
        title: 'DenCity — מרפאת שיניים בטביליסי',
        description: 'DenCity — מרפאת שיניים מודרנית בטביליסי: טיפולי שיניים, השתלות, יישור שיניים והלבנה. קביעת תור בוואטסאפ או בוויבר.',
      },
      pricesPage: DEFAULT_PRICES_TEXT.he,
      doctorsPage: DEFAULT_DOCTORS_TEXT.he,
      aesthetics: {
        eyebrow: 'Injectable Aesthetics',
        title: 'אסתטיקה בהזרקות',
        text: 'האסתטיקה בהזרקות כוללת טיפולים אסתטיים מתקדמים שמטרתם לשמור על היופי הטבעי של הפנים, לשפר את איכות העור ולטפל בשינויים הנובעים מגיל. כל טיפול מתוכנן באופן אישי, בהתאם לצרכי המטופל ולמבנה הפנים.',
        listTitle: 'השירותים שלנו',
        list: [
          'טיפול בבוטוקס',
          'עיצוב ועיבוי שפתיים',
          'עיצוב קווי פנים',
          'חומרי מילוי על בסיס חומצה היאלורונית',
          'ביורביטליזציה',
          'מזותרפיה',
          'שיפור איכות העור וגמישותו',
        ],
        cta: 'לקביעת ייעוץ',
        message: 'שלום! אני מתעניין/ת באסתטיקה בהזרקות.',
      },
      results: {
        eyebrow: 'תוצאות',
        title: 'תוצאות הטיפולים שלנו',
        text: 'מטופלים אמיתיים, תוצאות אמיתיות. גררו את הקו כדי להשוות בין לפני ואחרי.',
        before: 'לפני',
        after: 'אחרי',
      },
    },
  },
  settings: {
    phone: '555 22 52 72',
    whatsapp: '995555225272',
    viber: '995555225272',
    instagram: 'https://www.instagram.com/dencity_dental',
    instagramDoctor: 'https://www.instagram.com/dr.shalamberidze.nazi',
    facebook: 'https://www.facebook.com/share/1FvxZZ9AEG/',
    tiktok: 'https://www.tiktok.com/@nazishalamberidze6',
    mapEmbed: 'https://www.google.com/maps?q=7b+Elizbar+Mindeli+St,+Tbilisi,+Georgia&z=16&output=embed',
    mapLink: 'https://maps.app.goo.gl/XGoiPK3dQYH6ph5j7',
    streetAddress: '7b Elizbar Mindeli St',
    opens: '11:00',
    closes: '19:00',
    metaPixelId: '',
    googleTagId: '',
  },
  images: {
    hero: 'images/reception.jpg',
    storefront: 'images/exterior.jpg',
    quote: 'images/hallway.jpg',
  },
  gallery: [
    { src: 'images/reception-wide.jpg', span: 'big' },
    { src: 'images/cabinet-3.jpg', span: 'tall' },
    { src: 'images/waiting.jpg', span: 'tall' },
    { src: 'images/cabinet-1.jpg', span: 'tall' },
    { src: 'images/cabinet-2.jpg', span: '' },
    { src: 'images/hallway.jpg', span: '' },
    { src: 'images/corridor.jpg', span: 'tall' },
    { src: 'images/reception.jpg', span: '' },
    { src: 'images/doors.jpg', span: '' },
  ],
  prices: DEFAULT_PRICES,
  doctors: DEFAULT_DOCTORS,
  // TEMPORARY preview so the section can be seen; replace with real treatment photos.
  results: [
    {
      before: 'images/cabinet-1.jpg',
      after: 'images/cabinet-2.jpg',
      title: {
        ka: 'სატესტო ფოტო — შეიცვლება რეალური შედეგით',
        en: 'Sample photo — will be replaced with a real result',
        ru: 'Пример — будет заменён реальным результатом',
        he: 'תמונה לדוגמה — תוחלף בתוצאה אמיתית',
      },
    },
  ],
};

/**
 * Overlay saved data onto defaults so a missing key (e.g. a field added in a later
 * release) falls back to the default instead of rendering blank. Arrays replace whole.
 */
export function mergeDeep<T>(base: T, over: unknown): T {
  if (over === undefined || over === null) return base;
  if (Array.isArray(base)) return (Array.isArray(over) ? over : base) as T;
  if (typeof base === 'object' && base !== null) {
    if (typeof over !== 'object' || Array.isArray(over)) return base;
    const out: Record<string, unknown> = { ...(base as Record<string, unknown>) };
    for (const [k, v] of Object.entries(over as Record<string, unknown>)) {
      out[k] = k in out ? mergeDeep(out[k], v) : v;
    }
    return out as T;
  }
  return (typeof over === typeof base ? over : base) as T;
}

const MAP_HOSTS = new Set(['google.com', 'www.google.com', 'maps.google.com', 'google.ge', 'www.google.ge', 'maps.google.ge']);

/**
 * Returns the link only when it is an https Google Maps link; otherwise null.
 * Accepts maps.app.goo.gl short links, maps.google hosts and /maps paths on google hosts. Rejects
 * other Google paths such as /url?q=… (an open redirect) and the generic goo.gl shortener.
 */
export function safeMapLink(value: string | undefined | null): string | null {
  const l = value?.trim();
  if (!l) return null;
  try {
    const u = new URL(l);
    if (u.protocol !== 'https:') return null;
    const host = u.hostname.toLowerCase();
    if (host === 'maps.app.goo.gl') return /^\/[A-Za-z0-9_-]+$/.test(u.pathname) ? u.toString() : null;
    if (!MAP_HOSTS.has(host)) return null;
    if (host.startsWith('maps.')) return u.pathname === '/' || u.pathname.startsWith('/maps') ? u.toString() : null;
    return u.pathname === '/maps' || u.pathname.startsWith('/maps/') ? u.toString() : null;
  } catch {
    return null;
  }
}
