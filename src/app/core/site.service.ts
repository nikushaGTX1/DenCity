import { HttpClient } from '@angular/common/http';
import { Injectable, computed, inject, signal } from '@angular/core';
import { environment } from '../../environments/environment';
import { DEFAULTS, GalleryItem, ResultCase, SiteData, mergeDeep } from './site-data';
import { PriceList } from './prices-data';
import { Doctor } from './doctors-data';

const CACHE_KEY = 'dencity_site_v1';

/** Captions of the old placeholder result; they were saved together with real photos. */
const SAMPLE_CAPTIONS = new Set([
  'სატესტო ფოტო — შეიცვლება რეალური შედეგით',
  'Sample photo — will be replaced with a real result',
  'Пример — будет заменён реальным результатом',
  'תמונה לדוגמה — תוחלף בתוצאה אמיתית',
]);

function withoutSampleCaption(r: ResultCase): ResultCase {
  const clean = (v: string | undefined) => (SAMPLE_CAPTIONS.has(v?.trim() ?? '') ? '' : (v ?? ''));
  const t = r.title;
  return { ...r, title: { ka: clean(t?.ka), en: clean(t?.en), ru: clean(t?.ru), he: clean(t?.he) } };
}

@Injectable({ providedIn: 'root' })
export class SiteService {
  private readonly http = inject(HttpClient);

  /**
   * Starts with the content saved from the visitor's last visit (so the right photos and
   * videos appear immediately), else bundled defaults; the API answer then replaces it.
   */
  readonly data = signal<SiteData>(SiteService.fromCache() ?? DEFAULTS);
  readonly loaded = signal(false);

  readonly settings = computed(() => this.data().settings);
  readonly images = computed(() => this.data().images);
  readonly gallery = computed(() => this.data().gallery);

  private pending?: Promise<SiteData>;

  /** One request per page view, shared by every component that asks. */
  load(): Promise<SiteData> {
    this.pending ??= new Promise((resolve) => {
      this.http.get<Partial<SiteData>>(`${environment.apiUrl}/api/site`).subscribe({
        next: (remote) => {
          const merged = SiteService.merge(remote);
          this.data.set(merged);
          this.loaded.set(true);
          try {
            localStorage.setItem(CACHE_KEY, JSON.stringify(remote));
          } catch {
            /* storage full or disabled: caching is only a speed-up */
          }
          resolve(merged);
        },
        error: () => {
          this.loaded.set(true);
          this.pending = undefined;
          resolve(this.data());
        },
      });
    });
    return this.pending;
  }

  /** Overlay saved data onto defaults so missing keys fall back instead of rendering blank. */
  static merge(remote: Partial<SiteData>): SiteData {
    return {
      content: {
        ka: mergeDeep(DEFAULTS.content.ka, remote.content?.ka),
        en: mergeDeep(DEFAULTS.content.en, remote.content?.en),
        ru: mergeDeep(DEFAULTS.content.ru, remote.content?.ru),
        he: mergeDeep(DEFAULTS.content.he, remote.content?.he),
      },
      settings: mergeDeep(DEFAULTS.settings, remote.settings),
      images: mergeDeep(DEFAULTS.images, remote.images),
      gallery: Array.isArray(remote.gallery) ? (remote.gallery as GalleryItem[]) : DEFAULTS.gallery,
      prices: Array.isArray((remote.prices as PriceList | undefined)?.categories)
        ? (remote.prices as PriceList)
        : DEFAULTS.prices,
      results: Array.isArray(remote.results) ? (remote.results as ResultCase[]).map(withoutSampleCaption) : DEFAULTS.results,
      doctors: Array.isArray(remote.doctors) ? (remote.doctors as Doctor[]) : DEFAULTS.doctors,
    };
  }

  private static fromCache(): SiteData | null {
    try {
      const raw = localStorage.getItem(CACHE_KEY);
      return raw ? SiteService.merge(JSON.parse(raw) as Partial<SiteData>) : null;
    } catch {
      return null;
    }
  }

  /** Uploaded media is stored as "/api/media/<id>"; bundled images as "images/x.jpg". */
  static url(src: string): string {
    return src?.startsWith('/api/') ? environment.apiUrl + src : src;
  }
}
