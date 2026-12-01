import { Component, HostListener, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { SubNav } from '../shared/sub-nav';
import { LangService } from '../core/lang.service';
import { SeoService } from '../core/seo.service';
import { SiteService } from '../core/site.service';
import { TrackingService } from '../core/tracking.service';
import { ICONS, Lang } from '../core/site-data';
import { Localized, PriceItem } from '../core/prices-data';

@Component({
  selector: 'app-prices',
  standalone: true,
  imports: [RouterLink, SubNav],
  templateUrl: './prices.html',
})
export class PricesPage {
  private readonly site = inject(SiteService);
  private readonly seo = inject(SeoService);
  private readonly tracking = inject(TrackingService);
  readonly langSvc = inject(LangService);

  readonly icons = ICONS;
  readonly year = new Date().getFullYear();
  readonly lang = this.langSvc.lang;
  readonly t = computed(() => this.site.data().content[this.lang()]);
  readonly p = computed(() => this.t().pricesPage);
  readonly s = this.site.settings;
  readonly list = computed(() => this.site.data().prices);

  readonly query = signal('');
  readonly active = signal<number | null>(null);
  readonly scrolled = signal(false);

  /** Categories with only the items matching the search (in any language). */
  readonly visible = computed(() => {
    const q = this.query().trim().toLowerCase();
    return this.list()
      .categories.map((c, index) => ({
        ...c,
        index,
        items: q
          ? c.items.filter((i) =>
              [...Object.values(i.name), ...Object.values(c.name)].some((v) => v?.toLowerCase().includes(q)),
            )
          : c.items,
      }))
      .filter((c) => c.items.length);
  });

  readonly phoneHref = computed(() => 'tel:+995' + this.digits(this.s().phone).replace(/^995/, ''));
  readonly viberHref = computed(() => `viber://chat?number=%2B${this.digits(this.s().viber)}`);

  constructor() {
    this.langSvc.applyDir();
    this.seo.update(this.lang(), this.site.data(), 'prices');
    this.site.load().then((data) => {
      this.seo.update(this.lang(), data, 'prices');
      this.tracking.init(data.settings);
    });
  }

  onLang(l: Lang): void {
    this.seo.update(l, this.site.data(), 'prices');
  }

  /** Name in the visitor's language, falling back to Georgian when not translated. */
  tr(v: Localized | undefined): string {
    return v?.[this.lang()]?.trim() || v?.ka || '';
  }

  amount(item: PriceItem): string {
    const cur = this.list().currency;
    const a = item.price?.trim();
    const b = item.priceTo?.trim();
    if (!a) return this.p().onRequest;
    if (a === '0' && !b) return this.p().free;
    const value = b ? `${a} – ${b} ${cur}` : `${a} ${cur}`;
    return item.from ? this.p().from.replace('{p}', value) : value;
  }

  askHref(item: PriceItem): string {
    const text = this.p().askMessage + this.tr(item.name);
    return `https://wa.me/${this.digits(this.s().whatsapp)}?text=${encodeURIComponent(text)}`;
  }

  whatsappHref(): string {
    return `https://wa.me/${this.digits(this.s().whatsapp)}?text=${encodeURIComponent(this.t().contact.message)}`;
  }

  jump(index: number | null): void {
    this.active.set(index);
    if (index === null) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const el = document.getElementById(`cat-${index}`);
    if (el) window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 100, behavior: 'smooth' });
  }

  digits(v: string): string {
    return (v ?? '').replace(/\D/g, '');
  }

  @HostListener('window:scroll')
  onScroll(): void {
    this.scrolled.set(window.scrollY > 40);
  }
}
