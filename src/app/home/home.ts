import {
  AfterViewInit,
  Component,
  ElementRef,
  HostListener,
  OnDestroy,
  computed,
  inject,
  signal,
} from '@angular/core';
import { NgTemplateOutlet } from '@angular/common';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import { SiteService } from '../core/site.service';
import { SeoService } from '../core/seo.service';
import { TrackingService } from '../core/tracking.service';
import { ICONS, LANGS, Lang, RTL_LANGS } from '../core/site-data';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [NgTemplateOutlet],
  templateUrl: './home.html',
})
export class HomePage implements AfterViewInit, OnDestroy {
  private readonly host = inject(ElementRef<HTMLElement>);
  private readonly sanitizer = inject(DomSanitizer);
  private observer?: IntersectionObserver;
  readonly site = inject(SiteService);
  private readonly seo = inject(SeoService);
  private readonly tracking = inject(TrackingService);

  readonly year = new Date().getFullYear();
  readonly icons = ICONS;
  readonly url = SiteService.url;

  readonly langs: { id: Lang; label: string }[] = [
    { id: 'ka', label: 'ქა' },
    { id: 'en', label: 'EN' },
    { id: 'ru', label: 'RU' },
    { id: 'he', label: 'HE' },
  ];
  /** ?lang=xx (used by search engines and ads) wins over the visitor's saved choice. */
  readonly lang = signal<Lang>(HomePage.initialLang());
  readonly t = computed(() => this.site.data().content[this.lang()]);
  readonly s = this.site.settings;
  readonly images = this.site.images;
  readonly gallery = this.site.gallery;

  readonly phoneHref = computed(() => 'tel:+995' + this.digits(this.s().phone).replace(/^995/, ''));
  readonly whatsappHref = computed(
    () => `https://wa.me/${this.digits(this.s().whatsapp)}?text=${encodeURIComponent(this.t().contact.message)}`,
  );
  readonly viberHref = computed(() => `viber://chat?number=%2B${this.digits(this.s().viber)}`);
  readonly socials = computed(() =>
    (['instagram', 'facebook', 'tiktok'] as const)
      .map((k) => ({ key: k, href: this.s()[k]?.trim() }))
      .filter((x) => !!x.href && /^https:\/\//.test(x.href)),
  );
  /** Only Google Maps embed URLs are allowed into the iframe. */
  readonly mapUrl = computed<SafeResourceUrl | null>(() => {
    const m = this.s().mapEmbed?.trim();
    return m && /^https:\/\/www\.google\.com\/maps\/embed\?/.test(m)
      ? this.sanitizer.bypassSecurityTrustResourceUrl(m)
      : null;
  });

  readonly scrolled = signal(false);
  readonly menuOpen = signal(false);
  readonly lightbox = signal<number | null>(null);

  constructor() {
    this.applyDir(this.lang());
    this.seo.update(this.lang(), this.site.data());
    this.site.load().then((data) => {
      this.seo.update(this.lang(), data);
      this.tracking.init(data.settings);
      setTimeout(() => this.observeReveals());
    });
  }

  digits(v: string): string {
    return (v ?? '').replace(/\D/g, '');
  }

  setLang(next: Lang): void {
    if (next === this.lang()) return;
    this.lang.set(next);
    localStorage.setItem('dencity_lang', next);
    history.replaceState(null, '', next === 'ka' ? location.pathname : `${location.pathname}?lang=${next}`);
    this.seo.update(next, this.site.data());
    this.applyDir(next);
    setTimeout(() => this.observeReveals());
  }

  private static initialLang(): Lang {
    const fromUrl = new URLSearchParams(location.search).get('lang') as Lang | null;
    if (fromUrl && LANGS.includes(fromUrl)) return fromUrl;
    const saved = localStorage.getItem('dencity_lang') as Lang | null;
    return saved && LANGS.includes(saved) ? saved : 'ka';
  }

  private applyDir(l: Lang): void {
    document.documentElement.lang = l;
    document.documentElement.dir = RTL_LANGS.includes(l) ? 'rtl' : 'ltr';
  }

  closeMenu(): void {
    this.menuOpen.set(false);
  }

  openLightbox(i: number): void {
    this.lightbox.set(i);
    document.body.style.overflow = 'hidden';
  }

  closeLightbox(): void {
    this.lightbox.set(null);
    document.body.style.overflow = '';
  }

  step(dir: number, ev?: Event): void {
    ev?.stopPropagation();
    const i = this.lightbox();
    if (i === null) return;
    const n = this.gallery().length;
    this.lightbox.set((i + dir + n) % n);
  }

  @HostListener('window:scroll')
  onScroll(): void {
    this.scrolled.set(window.scrollY > 40);
  }

  @HostListener('document:keydown', ['$event'])
  onKey(e: KeyboardEvent): void {
    if (this.lightbox() === null) return;
    if (e.key === 'Escape') this.closeLightbox();
    if (e.key === 'ArrowRight') this.step(1);
    if (e.key === 'ArrowLeft') this.step(-1);
  }

  ngAfterViewInit(): void {
    this.observeReveals();
  }

  ngOnDestroy(): void {
    this.observer?.disconnect();
    document.body.style.overflow = '';
    document.documentElement.dir = 'ltr';
  }

  /** Re-run after data loads: @for blocks may have rendered new .reveal elements. */
  private observeReveals(): void {
    const els = (this.host.nativeElement as HTMLElement).querySelectorAll('.reveal:not(.in)');
    if (!('IntersectionObserver' in window)) {
      els.forEach((el) => el.classList.add('in'));
      return;
    }
    this.observer ??= new IntersectionObserver(
      (entries) =>
        entries.forEach((en) => {
          if (en.isIntersecting) {
            en.target.classList.add('in');
            this.observer?.unobserve(en.target);
          }
        }),
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' },
    );
    els.forEach((el) => this.observer!.observe(el));
  }
}
