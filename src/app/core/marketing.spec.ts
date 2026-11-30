import { TestBed } from '@angular/core/testing';
import { TrackingService } from './tracking.service';
import { SeoService } from './seo.service';
import { DEFAULTS } from './site-data';

describe('TrackingService', () => {
  afterEach(() => {
    delete window.fbq;
    delete window._fbq;
    delete window.gtag;
    delete window.dataLayer;
  });

  it('loads nothing when IDs are missing or malformed', () => {
    const t = TestBed.inject(TrackingService);
    t.init({ ...DEFAULTS.settings, metaPixelId: '12<script>', googleTagId: 'javascript:x' });
    expect(window.fbq).toBeUndefined();
    expect(window.gtag).toBeUndefined();
  });

  it('reports WhatsApp, Viber and phone clicks as Contact conversions', () => {
    const t = TestBed.inject(TrackingService);
    t.init({ ...DEFAULTS.settings, metaPixelId: '123456789012345', googleTagId: 'G-ABC1234XYZ' });
    const queue = window.fbq!.queue as unknown[][];
    expect(queue.map((a) => a[0] + ':' + a[1])).toEqual(['init:123456789012345', 'track:PageView']);

    for (const href of ['https://wa.me/995555225272', 'viber://chat?number=%2B995', 'tel:+995555225272', 'https://example.com']) {
      const a = document.createElement('a');
      a.setAttribute('href', href);
      a.addEventListener('click', (e) => e.preventDefault());
      document.body.appendChild(a);
      a.click();
      a.remove();
    }
    const contacts = queue.filter((a) => a[1] === 'Contact').map((a) => (a[2] as { content_name: string }).content_name);
    expect(contacts).toEqual(['whatsapp', 'viber', 'phone']);
    const gEvents = (window.dataLayer as IArguments[]).filter((a) => a[0] === 'event').map((a) => a[2].method);
    expect(gEvents).toEqual(['whatsapp', 'viber', 'phone']);
  });
});

describe('SeoService', () => {
  it('sets per-language title, description and canonical', () => {
    const seo = TestBed.inject(SeoService);
    seo.update('ru', DEFAULTS);
    expect(document.title).toBe(DEFAULTS.content.ru.seo.title);
    expect(document.querySelector('meta[name="description"]')?.getAttribute('content')).toBe(DEFAULTS.content.ru.seo.description);
    expect(document.querySelector('link[rel="canonical"]')?.getAttribute('href')).toMatch(/\/\?lang=ru$/);
    const ld = JSON.parse(document.getElementById('ld-dentist')!.textContent!);
    expect(ld['@type']).toBe('Dentist');
    expect(ld.openingHoursSpecification[0].opens).toBe('11:00');
  });
});

describe('safeMapLink', () => {
  it('accepts Google Maps hosts and rejects look-alikes', async () => {
    const { safeMapLink } = await import('./site-data');
    expect(safeMapLink('https://maps.app.goo.gl/XGoiPK3dQYH6ph5j7')).toBe('https://maps.app.goo.gl/XGoiPK3dQYH6ph5j7');
    expect(safeMapLink('https://www.google.com/maps/place/x')).toBeTruthy();
    expect(safeMapLink('https://google.evil.com/maps/x')).toBeNull();
    expect(safeMapLink('https://maps.google.com.evil.io/')).toBeNull();
    expect(safeMapLink('http://maps.app.goo.gl/x')).toBeNull();
    expect(safeMapLink('javascript:alert(1)')).toBeNull();
    expect(safeMapLink('https://www.google.com/url?q=https://evil.example')).toBeNull();
    expect(safeMapLink('https://goo.gl/x')).toBeNull();
    expect(safeMapLink('https://maps.app.goo.gl/a/b')).toBeNull();
    expect(safeMapLink('https://maps.google.com/?q=DenCity')).toBeTruthy();
  });
});
