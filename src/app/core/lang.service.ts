import { Injectable, signal } from '@angular/core';
import { LANGS, Lang, RTL_LANGS } from './site-data';

/** The visitor's language, shared by every public page. */
@Injectable({ providedIn: 'root' })
export class LangService {
  readonly options: { id: Lang; label: string }[] = [
    { id: 'ka', label: 'ქა' },
    { id: 'en', label: 'EN' },
    { id: 'ru', label: 'RU' },
    { id: 'he', label: 'HE' },
  ];

  /** ?lang=xx (used by search engines and ads) wins over the visitor's saved choice. */
  readonly lang = signal<Lang>(LangService.initial());

  set(next: Lang): void {
    this.lang.set(next);
    localStorage.setItem('dencity_lang', next);
    const path = location.pathname;
    history.replaceState(history.state, '', next === 'ka' ? path + location.hash : `${path}?lang=${next}${location.hash}`);
    this.applyDir();
  }

  /** Sets <html lang> and text direction (Hebrew is right-to-left). */
  applyDir(): void {
    const l = this.lang();
    document.documentElement.lang = l;
    document.documentElement.dir = RTL_LANGS.includes(l) ? 'rtl' : 'ltr';
  }

  /** Query string that keeps the current language when linking between pages. */
  query(): Record<string, string> | null {
    return this.lang() === 'ka' ? null : { lang: this.lang() };
  }

  private static initial(): Lang {
    const fromUrl = new URLSearchParams(location.search).get('lang') as Lang | null;
    if (fromUrl && LANGS.includes(fromUrl)) return fromUrl;
    const saved = localStorage.getItem('dencity_lang') as Lang | null;
    return saved && LANGS.includes(saved) ? saved : 'ka';
  }
}
