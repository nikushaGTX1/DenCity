import { Injectable } from '@angular/core';
import { Settings } from './site-data';

type Channel = 'whatsapp' | 'viber' | 'phone';

declare global {
  interface Window {
    fbq?: ((...args: unknown[]) => void) & { callMethod?: unknown; queue?: unknown[]; loaded?: boolean; version?: string; push?: unknown };
    _fbq?: unknown;
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

/** IDs are entered in the admin panel; strict patterns keep anything else out of script URLs. */
const PIXEL_ID = /^\d{10,20}$/;
const GTAG_ID = /^(G|AW|GT)-[A-Z0-9]{4,20}$/;

/**
 * Loads Meta Pixel and the Google tag when their IDs are configured, and reports
 * clicks on WhatsApp / Viber / phone links as conversions:
 *  - Meta: standard event `Contact` (content_name = channel)
 *  - Google: event `contact` (method = channel) — mark it as a key event in GA4.
 */
@Injectable({ providedIn: 'root' })
export class TrackingService {
  private pixelId = '';
  private gtagId = '';
  private listening = false;

  init(settings: Settings): void {
    const pixel = settings.metaPixelId?.trim() ?? '';
    const gtagId = settings.googleTagId?.trim().toUpperCase() ?? '';
    if (PIXEL_ID.test(pixel) && !this.pixelId) this.loadPixel(pixel);
    if (GTAG_ID.test(gtagId) && !this.gtagId) this.loadGtag(gtagId);
    if (!this.listening && (this.pixelId || this.gtagId)) {
      document.addEventListener('click', this.onClick, { capture: true });
      this.listening = true;
    }
  }

  private onClick = (e: MouseEvent): void => {
    const a = (e.target as Element | null)?.closest?.('a[href]') as HTMLAnchorElement | null;
    if (!a) return;
    const href = a.getAttribute('href') ?? '';
    const channel: Channel | null = href.startsWith('https://wa.me/')
      ? 'whatsapp'
      : href.startsWith('viber://')
        ? 'viber'
        : href.startsWith('tel:')
          ? 'phone'
          : null;
    if (channel) this.contact(channel);
  };

  private contact(channel: Channel): void {
    window.fbq?.('track', 'Contact', { content_name: channel });
    window.gtag?.('event', 'contact', { method: channel });
  }

  /** Official Meta Pixel base code, rewritten without eval-style string injection. */
  private loadPixel(id: string): void {
    this.pixelId = id;
    if (!window.fbq) {
      const fbq: Window['fbq'] = function (...args: unknown[]) {
        const self = fbq!;
        if (self.callMethod) (self.callMethod as (...a: unknown[]) => void)(...args);
        else self.queue!.push(args);
      } as Window['fbq'];
      fbq!.push = fbq;
      fbq!.loaded = true;
      fbq!.version = '2.0';
      fbq!.queue = [];
      window.fbq = fbq;
      if (!window._fbq) window._fbq = fbq;
      this.script('https://connect.facebook.net/en_US/fbevents.js');
    }
    window.fbq!('init', id);
    window.fbq!('track', 'PageView');
  }

  private loadGtag(id: string): void {
    this.gtagId = id;
    window.dataLayer = window.dataLayer || [];
    window.gtag = function (...args: unknown[]) {
      // gtag.js expects the Arguments object, not an array.
      // eslint-disable-next-line prefer-rest-params
      window.dataLayer!.push(arguments);
      void args;
    };
    window.gtag('js', new Date());
    window.gtag('config', id);
    this.script(`https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(id)}`);
  }

  private script(src: string): void {
    const s = document.createElement('script');
    s.async = true;
    s.src = src;
    document.head.appendChild(s);
  }
}
