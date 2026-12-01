import { Component, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LangService } from '../core/lang.service';
import { SeoService } from '../core/seo.service';
import { SiteService } from '../core/site.service';
import { TrackingService } from '../core/tracking.service';
import { Lang } from '../core/site-data';
import { SubNav } from '../shared/sub-nav';
import { DoctorCard } from '../shared/doctor-card';

@Component({
  selector: 'app-doctors',
  standalone: true,
  imports: [RouterLink, SubNav, DoctorCard],
  template: `
    <app-sub-nav active="doctors" (langChange)="onLang($event)" />

    <main class="pr">
      <section class="pr-hero">
        <div class="hero-glow"></div>
        <div class="wrap pr-hero-inner">
          <nav class="crumbs" aria-label="Breadcrumb">
            <a routerLink="/" [queryParams]="langSvc.query()">{{ t().pricesPage.home }}</a>
            <span>/</span>
            <span>{{ d().title }}</span>
          </nav>
          <h1>{{ d().title }}</h1>
          <p class="lead">{{ d().text }}</p>
        </div>
      </section>

      <section class="wrap doc-grid" [class.doc-one]="doctors().length === 1" [class.doc-two]="doctors().length === 2">
        @for (doc of doctors(); track $index) {
          <app-doctor-card [doctor]="doc" />
        }
      </section>

      <section class="pr-cta">
        <div class="wrap pr-cta-inner">
          <h2>{{ d().ctaTitle }}</h2>
          <p>{{ d().ctaText }}</p>
          <div class="pr-cta-btns">
            @if (wa()) {
              <a class="btn btn-wa" [href]="wa()" target="_blank" rel="noopener">WhatsApp</a>
            }
            @if (viber()) {
              <a class="btn btn-vb" [href]="viber()">Viber</a>
            }
            <a class="btn btn-ghost" [href]="phoneHref()">{{ s().phone }}</a>
          </div>
        </div>
      </section>
    </main>

    <footer class="footer">
      <div class="wrap f-bottom">© {{ year }} DenCity. {{ t().footer.rights }}</div>
    </footer>
  `,
})
export class DoctorsPage {
  private readonly site = inject(SiteService);
  private readonly seo = inject(SeoService);
  private readonly tracking = inject(TrackingService);
  readonly langSvc = inject(LangService);

  readonly year = new Date().getFullYear();
  readonly lang = this.langSvc.lang;
  readonly t = computed(() => this.site.data().content[this.lang()]);
  readonly d = computed(() => this.t().doctorsPage);
  readonly s = this.site.settings;
  readonly doctors = computed(() => this.site.data().doctors);

  private digits = (v: string) => (v ?? '').replace(/\D/g, '');
  readonly phoneHref = computed(() => 'tel:+995' + this.digits(this.s().phone).replace(/^995/, ''));
  readonly wa = computed(() =>
    this.digits(this.s().whatsapp)
      ? `https://wa.me/${this.digits(this.s().whatsapp)}?text=${encodeURIComponent(this.t().contact.message)}`
      : '',
  );
  readonly viber = computed(() => (this.digits(this.s().viber) ? `viber://chat?number=%2B${this.digits(this.s().viber)}` : ''));

  constructor() {
    this.langSvc.applyDir();
    this.seo.update(this.lang(), this.site.data(), 'doctors');
    this.site.load().then((data) => {
      this.seo.update(this.lang(), data, 'doctors');
      this.tracking.init(data.settings);
    });
  }

  onLang(l: Lang): void {
    this.seo.update(l, this.site.data(), 'doctors');
  }
}
