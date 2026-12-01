import { Component, computed, inject, input } from '@angular/core';
import { LangService } from '../core/lang.service';
import { SiteService } from '../core/site.service';
import { Doctor } from '../core/doctors-data';

@Component({
  selector: 'app-doctor-card',
  standalone: true,
  template: `
    <article class="doc">
      <div class="doc-photo">
        @if (doctor().photo) {
          <img [src]="url(doctor().photo)" [alt]="name()" loading="lazy" />
        } @else {
          <div class="doc-ph" aria-hidden="true">
            <span>{{ initials() }}</span>
          </div>
        }
        @if (yearsText(); as y) {
          <span class="doc-years">{{ y }}</span>
        }
      </div>
      <div class="doc-body">
        <h3>{{ name() }}</h3>
        @if (role()) {
          <p class="doc-role">{{ role() }}</p>
        }
        @if (!compact() && bio()) {
          <p class="doc-bio">{{ bio() }}</p>
        }
        <div class="doc-actions">
          @if (bookHref(); as b) {
            <a class="btn btn-gold btn-sm" [href]="b" target="_blank" rel="noopener">{{ text().book }}</a>
          }
          @if (instagram(); as ig) {
            <a class="social doc-ig" data-net="instagram" [href]="ig" target="_blank" rel="noopener" [attr.aria-label]="'Instagram — ' + name()">
              <svg viewBox="0 0 24 24" class="net-ico" aria-hidden="true">
                <rect x="3.2" y="3.2" width="17.6" height="17.6" rx="5.2" fill="none" stroke="currentColor" stroke-width="2" />
                <circle cx="12" cy="12" r="4.1" fill="none" stroke="currentColor" stroke-width="2" />
                <circle cx="17.2" cy="6.8" r="1.25" fill="currentColor" />
              </svg>
            </a>
          }
        </div>
      </div>
    </article>
  `,
})
export class DoctorCard {
  private readonly site = inject(SiteService);
  private readonly lang = inject(LangService).lang;
  readonly doctor = input.required<Doctor>();
  /** Home preview: hide the bio. */
  readonly compact = input(false);
  readonly url = SiteService.url;

  readonly text = computed(() => this.site.data().content[this.lang()].doctorsPage);
  private tr(v: Record<string, string> | undefined): string {
    return v?.[this.lang()]?.trim() || v?.['ka']?.trim() || '';
  }
  readonly name = computed(() => this.tr(this.doctor().name));
  readonly role = computed(() => this.tr(this.doctor().role));
  readonly bio = computed(() => this.tr(this.doctor().bio));
  readonly initials = computed(() =>
    this.name()
      .split(/\s+/)
      .filter(Boolean)
      .slice(0, 2)
      .map((w) => w[0])
      .join(''),
  );
  readonly yearsText = computed(() => {
    const y = this.doctor().years?.trim();
    return y ? this.text().years.replace('{n}', y) : '';
  });
  readonly bookHref = computed(() => {
    const n = (this.site.settings().whatsapp ?? '').replace(/\D/g, '');
    return n ? `https://wa.me/${n}?text=${encodeURIComponent(this.text().bookMessage + this.name())}` : null;
  });
  readonly instagram = computed(() => {
    const ig = this.doctor().instagram?.trim();
    try {
      const u = new URL(ig);
      return u.protocol === 'https:' && ['instagram.com', 'www.instagram.com'].includes(u.hostname) ? u.toString() : null;
    } catch {
      return null;
    }
  });
}
