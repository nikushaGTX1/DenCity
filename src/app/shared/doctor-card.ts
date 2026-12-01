import { Component, computed, inject, input } from '@angular/core';
import { LangService } from '../core/lang.service';
import { SiteService } from '../core/site.service';
import { Doctor, photoStyle } from '../core/doctors-data';

/** Portrait card: photo (or gold monogram) fills the card; name and specialty sit on a dark fade. */
@Component({
  selector: 'app-doctor-card',
  standalone: true,
  template: `
    <article class="doc" [class.doc-nophoto]="!doctor().photo">
      <div class="doc-media">
        @if (doctor().photo) {
          <img [src]="url(doctor().photo)" [alt]="name()" loading="lazy" [style]="imgStyle()" />
        } @else {
          <div class="doc-ph" aria-hidden="true">
            <svg class="doc-ph-mark" viewBox="0 0 100 112" fill="none">
              <g stroke="url(#gold)" stroke-linecap="round" stroke-linejoin="round">
                <path stroke-width="3" d="M27 104C20 80 8 54 9 33 10 15 23 8 36 10c10 2 16 10 24 12 8 2 15-1 20-6" />
                <path stroke-width="3" d="M50 18c8-9 22-12 32-9 10 3 13 13 11 27-3 22-12 48-19 68" />
                <path stroke-width="2.4" d="M77 26v11M71.5 31.5h11" />
              </g>
            </svg>
            <span class="doc-mono">{{ initials() }}</span>
          </div>
        }
      </div>
      <span class="doc-frame" aria-hidden="true"></span>

      @if (yearsText(); as y) {
        <span class="doc-years">{{ y }}</span>
      }

      <div class="doc-info">
        <span class="doc-line" aria-hidden="true"></span>
        <h3>{{ name() }}</h3>
        @if (role()) {
          <p class="doc-role">{{ role() }}</p>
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
}
