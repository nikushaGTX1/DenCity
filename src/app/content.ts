export type Lang = 'ka' | 'en';

/** Line icons, 24x24 viewBox, stroke-only. */
const ICON = {
  tooth:
    'M7 3c-2.5 0-4 2-4 4.5 0 3 1.2 5 2 8 .6 2.5 1 5.5 2.5 5.5S9.5 17 12 17s3 4 4.5 4 1.9-3 2.5-5.5c.8-3 2-5 2-8C21 5 19.5 3 17 3c-2 0-3 1-5 1S9 3 7 3Z',
  canal: 'M12 3v18M8 7c0 4 1.5 9 4 14M16 7c0 4-1.5 9-4 14M6 3h12',
  implant: 'M8 3h8l-1 5H9L8 3ZM9 10h6M9.5 13h5M10 16h4M11 19h2',
  crown: 'M4 18h16M5 18 3.5 8l5 3.5L12 5l3.5 6.5 5-3.5L19 18',
  braces: 'M3 9h18M3 15h18M6 6v12M12 6v12M18 6v12',
  sparkle: 'M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3ZM19 16l.7 2 2 .7-2 .7-.7 2-.7-2-2-.7 2-.7.7-2Z',
  clean: 'M4 20 14 10M14 10l3-6 3 3-6 3ZM5 13l1-2M8 16l-2 1',
  child: 'M12 8a3 3 0 1 0 0-6 3 3 0 0 0 0 6ZM6 22v-5a6 6 0 0 1 12 0v5M9 14l3 3 3-3',
};

const WHY_ICON = {
  doctor: 'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8ZM4 21a8 8 0 0 1 16 0M12 15v4M10 17h4',
  device: 'M4 5h16v10H4zM8 20h8M12 15v5',
  shield: 'M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6l-8-3ZM9 12l2 2 4-4',
  heart: 'M12 20s-7-4.5-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.5-7 10-7 10Z',
};

const services = (items: [keyof typeof ICON, string, string][]) =>
  items.map(([icon, title, text]) => ({ icon: ICON[icon], title, text }));

const why = (items: [keyof typeof WHY_ICON, string, string][]) =>
  items.map(([icon, title, text]) => ({ icon: WHY_ICON[icon], title, text }));

export const CONTENT = {
  ka: {
    nav: { services: 'სერვისები', clinic: 'კლინიკა', why: 'რატომ ჩვენ', contact: 'კონტაქტი', book: 'ჩაწერა' },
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
      items: services([
        ['tooth', 'თერაპია', 'კარიესის მკურნალობა და ესთეტიკური ბჟენი თანამედროვე მასალებით.'],
        ['canal', 'ენდოდონტია', 'არხების მკურნალობა მაღალი სიზუსტით და მინიმალური დისკომფორტით.'],
        ['implant', 'იმპლანტაცია', 'დაკარგული კბილის სანდო აღდგენა ხარისხიანი იმპლანტებით.'],
        ['crown', 'ორთოპედია', 'გვირგვინები, ვინირები და პროთეზირება ბუნებრივი შედეგით.'],
        ['braces', 'ორთოდონტია', 'თანკბილვის კორექცია ბრეკეტებითა და ელაინერებით.'],
        ['sparkle', 'გათეთრება', 'პროფესიული გათეთრება და ღიმილის ესთეტიკური დიზაინი.'],
        ['clean', 'პროფესიული წმენდა', 'ნადებისა და ქვის მოცილება, პოლირება და პროფილაქტიკა.'],
        ['child', 'ბავშვთა სტომატოლოგია', 'მზრუნველი და მშვიდი მიდგომა პატარა პაციენტებისთვის.'],
      ]),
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
      items: why([
        ['doctor', 'გამოცდილი ექიმები', 'სპეციალისტები, რომლებიც მუდმივად იხვეწებიან და ზრუნავენ თითოეულ პაციენტზე.'],
        ['device', 'თანამედროვე აპარატურა', 'უახლესი დანადგარები ზუსტი დიაგნოსტიკისა და მკურნალობისთვის.'],
        ['shield', 'უსაფრთხოება', 'ინსტრუმენტების სრული სტერილიზაცია საერთაშორისო სტანდარტებით.'],
        ['heart', 'კომფორტი', 'მყუდრო გარემო და ინდივიდუალური მიდგომა პირველივე ვიზიტიდან.'],
      ]),
      steps: ['კონსულტაცია', 'დიაგნოსტიკა', 'მკურნალობის გეგმა', 'ლამაზი ღიმილი'],
    },
    contact: {
      eyebrow: 'გვესტუმრეთ',
      title: 'ჩაეწერეთ ვიზიტზე',
      text: 'შეავსეთ ფორმა და ჩვენი ადმინისტრატორი მალე დაგიკავშირდებათ დროის დასაზუსტებლად.',
      phone: 'ტელეფონი',
      hours: 'სამუშაო საათები',
      hoursValue: 'ორშ – შაბ: 10:00 – 19:00',
      address: 'მისამართი',
      addressValue: 'თბილისი, საქართველო',
      form: {
        name: 'სახელი და გვარი',
        phone: 'ტელეფონის ნომერი',
        service: 'სერვისი',
        choose: 'აირჩიეთ სერვისი',
        date: 'სასურველი თარიღი',
        note: 'კომენტარი (არასავალდებულო)',
        submit: 'გაგზავნა',
        okTitle: 'მადლობა!',
        okText: 'თქვენი მოთხოვნა მიღებულია. ჩვენ მალე დაგიკავშირდებით.',
        again: 'ახალი მოთხოვნა',
      },
    },
    footer: { tagline: 'სტომატოლოგიური კლინიკა', rights: 'ყველა უფლება დაცულია.' },
  },
  en: {
    nav: { services: 'Services', clinic: 'Clinic', why: 'Why us', contact: 'Contact', book: 'Book' },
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
      items: services([
        ['tooth', 'Therapy', 'Cavity treatment and aesthetic fillings with modern materials.'],
        ['canal', 'Endodontics', 'Precise root canal treatment with minimal discomfort.'],
        ['implant', 'Implants', 'Reliable tooth replacement with high-quality implants.'],
        ['crown', 'Prosthodontics', 'Crowns, veneers and dentures with natural-looking results.'],
        ['braces', 'Orthodontics', 'Bite correction with braces and clear aligners.'],
        ['sparkle', 'Whitening', 'Professional whitening and aesthetic smile design.'],
        ['clean', 'Hygiene', 'Plaque and tartar removal, polishing and prevention.'],
        ['child', 'Pediatric care', 'A gentle, caring approach for our youngest patients.'],
      ]),
    },
    clinic: {
      eyebrow: 'Interior',
      title: 'Our clinic',
      text: 'A space where cleanliness, calm and elegance meet.',
    },
    quote: 'A smile is the most beautiful jewel you wear every day.',
    why: {
      eyebrow: 'Advantages',
      title: 'Why DenCity?',
      items: why([
        ['doctor', 'Experienced doctors', 'Specialists who keep learning and care about every patient.'],
        ['device', 'Modern equipment', 'The latest units for accurate diagnostics and treatment.'],
        ['shield', 'Safety', 'Full instrument sterilization to international standards.'],
        ['heart', 'Comfort', 'A cozy atmosphere and a personal approach from the first visit.'],
      ]),
      steps: ['Consultation', 'Diagnostics', 'Treatment plan', 'Beautiful smile'],
    },
    contact: {
      eyebrow: 'Visit us',
      title: 'Book an appointment',
      text: 'Fill in the form and our administrator will contact you shortly to confirm the time.',
      phone: 'Phone',
      hours: 'Working hours',
      hoursValue: 'Mon – Sat: 10:00 – 19:00',
      address: 'Address',
      addressValue: 'Tbilisi, Georgia',
      form: {
        name: 'Full name',
        phone: 'Phone number',
        service: 'Service',
        choose: 'Choose a service',
        date: 'Preferred date',
        note: 'Comment (optional)',
        submit: 'Send request',
        okTitle: 'Thank you!',
        okText: 'Your request has been received. We will contact you soon.',
        again: 'New request',
      },
    },
    footer: { tagline: 'Dental Clinic', rights: 'All rights reserved.' },
  },
} as const;
