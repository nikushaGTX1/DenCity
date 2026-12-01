import { Component, computed, inject, input } from '@angular/core';
import { LangService } from '../core/lang.service';
import { SiteService } from '../core/site.service';
import { Doctor, photoStyle } from '../core/doctors-data';

/** Clean team card: photo in a rounded window, details on white below. */
@Component({
  selector: 'app-doctor-card',
  standalone: true,
  template: `
    <article class="doc">
      <div class="doc-media">
        @if (doctor().photo) {
          <img [src]="url(doctor().photo)" [alt]="name()" loading="lazy" [style]="imgStyle()" />
        } @else {
          <div class="doc-ph" aria-hidden="true">
            <span class="doc-mono">{{ initials() }}</span>
          </div>
        }
      </div>
      <div class="doc-info">
        <h3>{{ name() }}</h3>
        @if (role()) {
          <p class="doc-role">{{ role() }}</p>
        }
        @if (yearsText(); as y) {
          <p class="doc-years">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9L12 3Z" /></svg>
            {{ y }}
          </p>
        }
        @if (!compact() && bio()) {
          <p class="doc-bio">{{ bio() }}</p>
        }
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
  readonly imgStyle = computed(() => photoStyle(this.doctor()));

  private readonly text = computed(() => this.site.data().content[this.lang()].doctorsPage);
  private tr(v: Record<string, string> | undefined): string {
    return v?.[this.lang()]?.trim() || v?.['ka']?.trim() || Object.values(v ?? {}).find((s) => s?.trim())?.trim() || '';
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
}
