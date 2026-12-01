import { Component, computed, inject, input, output } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LangService } from '../core/lang.service';
import { SiteService } from '../core/site.service';
import { Lang } from '../core/site-data';

/** Top bar for the inner pages (prices, doctors): logo, links, language switch, booking. */
@Component({
  selector: 'app-sub-nav',
  standalone: true,
  imports: [RouterLink],
  template: `
    <svg width="0" height="0" style="position: absolute" aria-hidden="true">
      <defs>
        <linearGradient id="gold" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stop-color="#FBEBB5" />
          <stop offset=".45" stop-color="#E2B95E" />
          <stop offset="1" stop-color="#A97A2C" />
        </linearGradient>
      </defs>
    </svg>
    <header class="nav solid">
      <div class="wrap nav-inner">
        <a routerLink="/" [queryParams]="langSvc.query()" class="brand" aria-label="DenCity">
          <svg class="mark" viewBox="0 0 100 112" fill="none" aria-hidden="true">
            <g stroke="url(#gold)" stroke-linecap="round" stroke-linejoin="round">
              <path stroke-width="5.5" d="M27 104C20 80 8 54 9 33 10 15 23 8 36 10c10 2 16 10 24 12 8 2 15-1 20-6" />
              <path stroke-width="5.5" d="M50 18c8-9 22-12 32-9 10 3 13 13 11 27-3 22-12 48-19 68" />
              <path stroke-width="4" d="M77 26v11M71.5 31.5h11" />
            </g>
          </svg>
          <span class="brand-text">
            <span class="brand-name">DenCity</span>
            <span class="brand-sub">{{ t().footer.tagline }}</span>
          </span>
        </a>

        <nav class="links pr-links">
          <a routerLink="/" [queryParams]="langSvc.query()">{{ t().pricesPage.home }}</a>
          <a routerLink="/" [queryParams]="langSvc.query()" fragment="services">{{ t().nav.services }}</a>
          <a routerLink="/doctors" [queryParams]="langSvc.query()" [class.on]="active() === 'doctors'">{{ t().nav.doctors }}</a>
          <a routerLink="/prices" [queryParams]="langSvc.query()" [class.on]="active() === 'prices'">{{ t().nav.prices }}</a>
          <a routerLink="/" [queryParams]="langSvc.query()" fragment="contact">{{ t().nav.contact }}</a>
        </nav>

        <div class="nav-actions">
          <div class="lang" role="group" aria-label="Language">
            @for (l of langSvc.options; track l.id) {
              <button type="button" [class.on]="lang() === l.id" [attr.aria-pressed]="lang() === l.id" (click)="setLang(l.id)">
                {{ l.label }}
              </button>
            }
          </div>
          @if (whatsappHref(); as wa) {
            <a [href]="wa" target="_blank" rel="noopener" class="btn btn-gold btn-sm hide-sm">{{ t().nav.book }}</a>
          }
        </div>
      </div>
    </header>
  `,
})
export class SubNav {
  private readonly site = inject(SiteService);
  readonly langSvc = inject(LangService);
  readonly active = input<'prices' | 'doctors'>('prices');
  readonly langChange = output<Lang>();

  readonly lang = this.langSvc.lang;
  readonly t = computed(() => this.site.data().content[this.lang()]);
  readonly whatsappHref = computed(() => {
    const n = (this.site.settings().whatsapp ?? '').replace(/\D/g, '');
    return n ? `https://wa.me/${n}?text=${encodeURIComponent(this.t().contact.message)}` : null;
  });

  setLang(l: Lang): void {
    this.langSvc.set(l);
    this.langChange.emit(l);
  }
}
