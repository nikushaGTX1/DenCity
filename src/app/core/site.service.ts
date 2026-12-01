import { HttpClient } from '@angular/common/http';
import { Injectable, computed, inject, signal } from '@angular/core';
import { environment } from '../../environments/environment';
import { DEFAULTS, GalleryItem, ResultCase, SiteData, mergeDeep } from './site-data';
import { PriceList } from './prices-data';
import { Doctor } from './doctors-data';

@Injectable({ providedIn: 'root' })
export class SiteService {
  private readonly http = inject(HttpClient);

  /** Starts with bundled defaults so the page renders instantly, even while the API wakes up. */
  readonly data = signal<SiteData>(DEFAULTS);
  readonly loaded = signal(false);

  readonly settings = computed(() => this.data().settings);
  readonly images = computed(() => this.data().images);
  readonly gallery = computed(() => this.data().gallery);

  load(): Promise<SiteData> {
    return new Promise((resolve) => {
      this.http.get<Partial<SiteData>>(`${environment.apiUrl}/api/site`).subscribe({
        next: (remote) => {
          const merged: SiteData = {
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
            results: Array.isArray(remote.results) ? (remote.results as ResultCase[]) : DEFAULTS.results,
            doctors: Array.isArray(remote.doctors) ? (remote.doctors as Doctor[]) : DEFAULTS.doctors,
          };
          this.data.set(merged);
          this.loaded.set(true);
          resolve(merged);
        },
        error: () => {
          this.loaded.set(true);
          resolve(this.data());
        },
      });
    });
  }

  /** Uploaded media is stored as "/api/media/<id>"; bundled images as "images/x.jpg". */
  static url(src: string): string {
    return src?.startsWith('/api/') ? environment.apiUrl + src : src;
  }
}
