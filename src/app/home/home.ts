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
import { RouterLink } from '@angular/router';
import { BeforeAfter } from './before-after';
import { DoctorCard } from '../shared/doctor-card';
import { LangService } from '../core/lang.service';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import { SiteService } from '../core/site.service';
import { SeoService } from '../core/seo.service';
import { TrackingService } from '../core/tracking.service';
import { ICONS, Lang, safeMapLink } from '../core/site-data';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [NgTemplateOutlet, RouterLink, BeforeAfter, DoctorCard],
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

  readonly langSvc = inject(LangService);
  readonly langs = this.langSvc.options;
  readonly lang = this.langSvc.lang;
  readonly t = computed(() => this.site.data().content[this.lang()]);
  readonly s = this.site.settings;
  readonly images = this.site.images;
  readonly gallery = this.site.gallery;
  /** Slots whose photo failed to load; they are retried as video (older saves have no kind). */
  readonly failedSlots = signal<Set<string>>(new Set());
  slotIsVideo(slot: 'hero' | 'storefront' | 'quote'): boolean {
    return this.images().kinds?.[slot] === 'video' || this.failedSlots().has(slot);
  }
  slotFailed(slot: string): void {
    this.failedSlots.update((s) => new Set(s).add(slot));
    setTimeout(() => this.observeReveals());
  }
  readonly doctorsPreview = computed(() => this.site.data().doctors.slice(0, 3));
  readonly results = computed(() => this.site.data().results.filter((r) => r.before || r.after));

  /** Title in the visitor's language, falling back to Georgian. */
  caseTitle(r: { title: Record<string, string> }): string {
    return r.title?.[this.lang()]?.trim() || r.title?.['ka'] || '';
  }

  readonly phoneHref = computed(() => 'tel:+995' + this.digits(this.s().phone).replace(/^995/, ''));
  readonly whatsappHref = computed(
    () => `https://wa.me/${this.digits(this.s().whatsapp)}?text=${encodeURIComponent(this.t().contact.message)}`,
  );
  readonly aestheticsHref = computed(
    () => `https://wa.me/${this.digits(this.s().whatsapp)}?text=${encodeURIComponent(this.t().aesthetics.message)}`,
  );
  readonly viberHref = computed(() => `viber://chat?number=%2B${this.digits(this.s().viber)}`);
  readonly socials = computed(() =>
    (
      [
        { key: 'instagram', icon: 'instagram', label: 'Instagram — DenCity' },
        { key: 'instagramDoctor', icon: 'instagram', label: 'Instagram — Dr. Nazi Shalamberidze' },
        { key: 'facebook', icon: 'facebook', label: 'Facebook — DenCity' },
        { key: 'tiktok', icon: 'tiktok', label: 'TikTok' },
      ] as const
    )
      .map((x) => ({ ...x, href: this.s()[x.key]?.trim() }))
      .filter((x) => !!x.href && /^https:\/\//.test(x.href)),
  );
  /** Only Google Maps embed URLs are allowed into the iframe. */
  readonly mapUrl = computed<SafeResourceUrl | null>(() => {
    const m = this.s().mapEmbed?.trim();
    return m && /^https:\/\/www\.google\.com\/maps(\/embed)?\?/.test(m) && (m.includes('/embed?') || m.includes('output=embed'))
      ? this.sanitizer.bypassSecurityTrustResourceUrl(m)
      : null;
  });

  /** Only https Google Maps links are opened from the address and map card. */
  readonly mapLink = computed(() => safeMapLink(this.s().mapLink));

  readonly scrolled = signal(false);
  readonly menuOpen = signal(false);
  readonly lightbox = signal<number | null>(null);

  constructor() {
    this.langSvc.applyDir();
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
    this.langSvc.set(next);
    this.seo.update(next, this.site.data());
    setTimeout(() => this.observeReveals());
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
    this.videoObserver?.disconnect();
    document.body.style.overflow = '';
  }

  private videoObserver?: IntersectionObserver;

  /**
   * Gallery videos play by themselves (muted, looping) while on screen and pause when
   * scrolled away, so off-screen videos don't use the visitor's data or battery.
   */
  private observeVideos(): void {
    const vids = (this.host.nativeElement as HTMLElement).querySelectorAll<HTMLVideoElement>('.g-item video, video.slot-video');
    if (!vids.length) return;
    const play = (v: HTMLVideoElement) => {
      v.muted = true; // required for autoplay in every browser
      v.play().catch(() => {
        /* autoplay refused (e.g. data saver): the tile stays on its first frame */
      });
    };
    if (!('IntersectionObserver' in window)) {
      vids.forEach(play);
      return;
    }
    this.videoObserver ??= new IntersectionObserver(
      (entries) =>
        entries.forEach((en) => {
          const v = en.target as HTMLVideoElement;
          if (en.isIntersecting) play(v);
          else v.pause();
        }),
      { threshold: 0.25 },
    );
    vids.forEach((v) => this.videoObserver!.observe(v));
  }

  /** Re-run after data loads: @for blocks may have rendered new .reveal elements. */
  private observeReveals(): void {
    this.observeVideos();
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
