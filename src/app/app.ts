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
import { CONTENT, Lang } from './content';

interface GalleryItem {
  src: string;
  span: 'tall' | 'wide' | 'big' | '';
}

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  standalone: false,
  styleUrl: './app.css',
})
export class App implements AfterViewInit, OnDestroy {
  private readonly host = inject(ElementRef<HTMLElement>);
  private observer?: IntersectionObserver;

  readonly phone = '555 22 52 72';
  readonly phoneHref = 'tel:+995555225272';
  readonly year = new Date().getFullYear();

  readonly lang = signal<Lang>('ka');
  readonly t = computed(() => CONTENT[this.lang()]);

  readonly scrolled = signal(false);
  readonly menuOpen = signal(false);
  readonly lightbox = signal<number | null>(null);
  readonly sent = signal(false);

  readonly form = { name: '', phone: '', service: '', date: '', note: '' };

  readonly gallery: GalleryItem[] = [
    { src: 'images/reception-wide.jpg', span: 'big' },
    { src: 'images/cabinet-3.jpg', span: 'tall' },
    { src: 'images/waiting.jpg', span: 'tall' },
    { src: 'images/cabinet-1.jpg', span: 'tall' },
    { src: 'images/cabinet-2.jpg', span: '' },
    { src: 'images/hallway.jpg', span: '' },
    { src: 'images/corridor.jpg', span: 'tall' },
    { src: 'images/reception.jpg', span: '' },
    { src: 'images/doors.jpg', span: '' },
  ];

  toggleLang(): void {
    const next: Lang = this.lang() === 'ka' ? 'en' : 'ka';
    this.lang.set(next);
    document.documentElement.lang = next;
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
    const n = this.gallery.length;
    this.lightbox.set((i + dir + n) % n);
  }

  submit(valid: boolean | null): void {
    if (!valid) return;
    this.sent.set(true);
  }

  resetForm(): void {
    Object.assign(this.form, { name: '', phone: '', service: '', date: '', note: '' });
    this.sent.set(false);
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
    const els = (this.host.nativeElement as HTMLElement).querySelectorAll('.reveal');
    if (!('IntersectionObserver' in window)) {
      els.forEach((el) => el.classList.add('in'));
      return;
    }
    this.observer = new IntersectionObserver(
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

  ngOnDestroy(): void {
    this.observer?.disconnect();
  }
}
