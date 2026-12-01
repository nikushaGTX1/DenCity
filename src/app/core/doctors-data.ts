import type { Lang } from './site-data';
import type { Localized } from './prices-data';

export interface Doctor {
  /** Portrait; empty shows an elegant placeholder with the initials. */
  photo: string;
  name: Localized;
  /** Specialty, e.g. "Dentist-orthopedist". */
  role: Localized;
  bio: Localized;
  /** Years of experience as typed; empty hides the badge. */
  years: string;
  instagram: string;
  /** Photo framing set in the admin panel: focus point in % (0–100) and zoom in % (100–250). */
  posX?: number;
  posY?: number;
  zoom?: number;
}

/** CSS for a doctor photo so the website card and the admin preview frame it the same way. */
export function photoStyle(d: Pick<Doctor, 'posX' | 'posY' | 'zoom'>): Record<string, string> {
  const x = d.posX ?? 50;
  const y = d.posY ?? 18;
  const z = (d.zoom ?? 100) / 100;
  return { 'object-position': `${x}% ${y}%`, 'transform-origin': `${x}% ${y}%`, '--z': String(z) };
}

export interface DoctorsText {
  eyebrow: string;
  title: string;
  text: string;
  /** "{n}" is replaced by the number of years. */
  years: string;
  book: string;
  /** Start of the WhatsApp message; the doctor's name is appended. */
  bookMessage: string;
  viewAll: string;
  homeTitle: string;
  homeText: string;
  ctaTitle: string;
  ctaText: string;
  seo: { title: string; description: string };
}

const L = (ka: string, en: string, ru: string, he: string): Localized => ({ ka, en, ru, he });

/**
 * Starting team. Only the name and Instagram come from the clinic; the specialty,
 * bio, experience and photo are for the clinic to fill in the admin panel.
 */
export const DEFAULT_DOCTORS: Doctor[] = [
  {
    photo: '',
    name: L('ნაზი შალამბერიძე', 'Nazi Shalamberidze', 'Нази Шаламберидзе', 'נאזי שלמברידזה'),
    role: L('სტომატოლოგი', 'Dentist', 'Стоматолог', 'רופאת שיניים'),
    bio: L('', '', '', ''),
    years: '',
    instagram: 'https://www.instagram.com/dr.shalamberidze.nazi',
  },
];

export const DEFAULT_DOCTORS_TEXT: Record<Lang, DoctorsText> = {
  ka: {
    eyebrow: 'ჩვენი გუნდი',
    title: 'ჩვენი ექიმები',
    text: 'გამოცდილი სპეციალისტები, რომლებიც ზრუნავენ თქვენს ჯანმრთელ და ლამაზ ღიმილზე.',
    years: '{n} წლიანი გამოცდილება',
    book: 'ჩაწერა',
    bookMessage: 'გამარჯობა! მსურს ჩაწერა ექიმთან: ',
    viewAll: 'ყველა ექიმი',
    homeTitle: 'გაიცანით ჩვენი ექიმები',
    homeText: 'პროფესიონალები, რომლებსაც შეგიძლიათ ენდოთ.',
    ctaTitle: 'გსურთ კონკრეტულ ექიმთან ჩაწერა?',
    ctaText: 'მოგვწერეთ — შეგირჩევთ მოსახერხებელ დროს.',
    seo: {
      title: 'ექიმები — DenCity სტომატოლოგიური კლინიკა თბილისში',
      description: 'გაიცანით DenCity-ის ექიმები: გამოცდილი სტომატოლოგები თბილისში. ჩაეწერეთ WhatsApp-ით ან Viber-ით.',
    },
  },
  en: {
    eyebrow: 'Our team',
    title: 'Our doctors',
    text: 'Experienced specialists who care about your healthy, beautiful smile.',
    years: '{n} years of experience',
    book: 'Book',
    bookMessage: 'Hello! I would like to book with Dr. ',
    viewAll: 'All doctors',
    homeTitle: 'Meet our doctors',
    homeText: 'Professionals you can trust.',
    ctaTitle: 'Want to book with a specific doctor?',
    ctaText: "Message us — we'll find a convenient time.",
    seo: {
      title: 'Doctors — DenCity Dental Clinic in Tbilisi',
      description: 'Meet the DenCity doctors: experienced dentists in Tbilisi. Book via WhatsApp or Viber.',
    },
  },
  ru: {
    eyebrow: 'Наша команда',
    title: 'Наши врачи',
    text: 'Опытные специалисты, которые заботятся о вашей здоровой и красивой улыбке.',
    years: 'Опыт: {n} лет',
    book: 'Записаться',
    bookMessage: 'Здравствуйте! Хочу записаться к врачу: ',
    viewAll: 'Все врачи',
    homeTitle: 'Познакомьтесь с нашими врачами',
    homeText: 'Профессионалы, которым можно доверять.',
    ctaTitle: 'Хотите записаться к конкретному врачу?',
    ctaText: 'Напишите нам — подберём удобное время.',
    seo: {
      title: 'Врачи — стоматология DenCity в Тбилиси',
      description: 'Врачи DenCity: опытные стоматологи в Тбилиси. Запись через WhatsApp или Viber.',
    },
  },
  he: {
    eyebrow: 'הצוות שלנו',
    title: 'הרופאים שלנו',
    text: 'מומחים מנוסים שדואגים לחיוך הבריא והיפה שלכם.',
    years: '{n} שנות ניסיון',
    book: 'קביעת תור',
    bookMessage: 'שלום! אני רוצה לקבוע תור אצל: ',
    viewAll: 'כל הרופאים',
    homeTitle: 'הכירו את הרופאים שלנו',
    homeText: 'אנשי מקצוע שאפשר לסמוך עליהם.',
    ctaTitle: 'רוצים לקבוע תור אצל רופא מסוים?',
    ctaText: 'כתבו לנו — נמצא זמן נוח.',
    seo: {
      title: 'רופאים — מרפאת השיניים DenCity בטביליסי',
      description: 'הכירו את רופאי DenCity: רופאי שיניים מנוסים בטביליסי. קביעת תור בוואטסאפ או בוויבר.',
    },
  },
};
