import { Injectable, inject } from '@angular/core';
import { DOCUMENT } from '@angular/common';
import { Meta, Title } from '@angular/platform-browser';
import { Lang, LANGS, SiteData, safeMapLink } from './site-data';

const OG_LOCALE: Record<Lang, string> = { ka: 'ka_GE', en: 'en_US', ru: 'ru_RU', he: 'he_IL' };

/**
 * Keeps title, description, canonical, Open Graph and the Dentist structured data in
 * sync with the current language and saved settings. index.html carries the same tags
 * statically (Georgian) for crawlers that do not run JavaScript, such as Facebook's.
 */
@Injectable({ providedIn: 'root' })
export class SeoService {
  private readonly title = inject(Title);
  private readonly meta = inject(Meta);
  private readonly doc = inject(DOCUMENT);

  /** The address the site is served from (Railway domain, custom domain, localhost…). */
  static origin(): string {
    return location.origin;
  }

  static pageUrl(lang: Lang, path = ''): string {
    return `${SeoService.origin()}/${path}${lang === 'ka' ? '' : `?lang=${lang}`}`;
  }

  update(lang: Lang, data: SiteData, page: 'home' | 'prices' | 'doctors' = 'home'): void {
    const c = data.content[lang];
    const seo = page === 'prices' ? c.pricesPage.seo : page === 'doctors' ? c.doctorsPage.seo : c.seo;
    const url = SeoService.pageUrl(lang, page === 'home' ? '' : page);
    this.title.setTitle(seo.title);
    this.meta.updateTag({ name: 'description', content: seo.description });
    this.meta.updateTag({ property: 'og:title', content: seo.title });
    this.meta.updateTag({ property: 'og:description', content: seo.description });
    this.meta.updateTag({ property: 'og:url', content: url });
    this.meta.updateTag({ property: 'og:locale', content: OG_LOCALE[lang] });
    this.meta.updateTag({ name: 'twitter:title', content: seo.title });
    this.meta.updateTag({ name: 'twitter:description', content: seo.description });
    this.meta.updateTag({ name: 'robots', content: 'index, follow' });
    this.link('canonical', url);
    this.jsonLd(lang, data);
  }

  noindex(): void {
    this.meta.updateTag({ name: 'robots', content: 'noindex, nofollow' });
  }

  private link(rel: string, href: string): void {
    let el = this.doc.head.querySelector<HTMLLinkElement>(`link[rel="${rel}"]`);
    if (!el) {
      el = this.doc.createElement('link');
      el.rel = rel;
      this.doc.head.appendChild(el);
    }
    el.href = href;
  }

  private jsonLd(lang: Lang, data: SiteData): void {
    const s = data.settings;
    const c = data.content[lang];
    const digits = (v: string) => (v ?? '').replace(/\D/g, '');
    const phone = digits(s.phone);
    const sameAs = [s.instagram, s.instagramDoctor, s.facebook, s.tiktok].filter((x) => /^https:\/\//.test(x?.trim() ?? ''));
    const ld = {
      '@context': 'https://schema.org',
      '@type': 'Dentist',
      name: 'DenCity',
      alternateName: 'დენსითი',
      description: c.seo.description,
      url: `${SeoService.origin()}/`,
      logo: `${SeoService.origin()}/icon-512.png`,
      image: [`${SeoService.origin()}/og-image.jpg`],
      telephone: phone ? `+995${phone.replace(/^995/, '')}` : undefined,
      address: {
        '@type': 'PostalAddress',
        streetAddress: data.settings.streetAddress?.trim() || undefined,
        addressLocality: 'Tbilisi',
        addressCountry: 'GE',
      },
      openingHoursSpecification: [
        {
          '@type': 'OpeningHoursSpecification',
          dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
          opens: data.settings.opens || '11:00',
          closes: data.settings.closes || '19:00',
        },
      ],
      hasMap: safeMapLink(data.settings.mapLink) ?? undefined,
      availableLanguage: LANGS,
      sameAs: sameAs.length ? sameAs : undefined,
    };
    let el = this.doc.getElementById('ld-dentist');
    if (!el) {
      el = this.doc.createElement('script');
      el.id = 'ld-dentist';
      el.setAttribute('type', 'application/ld+json');
      this.doc.head.appendChild(el);
    }
    el.textContent = JSON.stringify(ld);
  }
}
