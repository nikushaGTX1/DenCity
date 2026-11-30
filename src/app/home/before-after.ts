import { Component, input, signal } from '@angular/core';

/**
 * Before/after comparison: the "after" photo fills the frame and the "before" photo
 * is revealed up to a draggable divider. A native range input does the dragging, so
 * it works with mouse, touch and keyboard. With only one photo it shows just that photo.
 */
@Component({
  selector: 'app-before-after',
  standalone: true,
  template: `
    <div class="ba" dir="ltr" [style.--p]="pos() + '%'">
      <img class="ba-after" [src]="after() || before()" [alt]="alt()" loading="lazy" draggable="false" />
      @if (before() && after()) {
        <img class="ba-before" [src]="before()" [alt]="alt()" loading="lazy" draggable="false" />
        <span class="ba-tag ba-tag-l">{{ beforeLabel() }}</span>
        <span class="ba-tag ba-tag-r">{{ afterLabel() }}</span>
        <span class="ba-line" aria-hidden="true">
          <span class="ba-knob">
            <svg viewBox="0 0 24 24"><path d="m9 7-5 5 5 5M15 7l5 5-5 5" /></svg>
          </span>
        </span>
        <input
          class="ba-range"
          type="range"
          min="0"
          max="100"
          [value]="pos()"
          (input)="pos.set(+$any($event.target).value)"
          [attr.aria-label]="beforeLabel() + ' / ' + afterLabel()"
        />
      }
    </div>
  `,
})
export class BeforeAfter {
  readonly before = input('');
  readonly after = input('');
  readonly alt = input('');
  readonly beforeLabel = input('Before');
  readonly afterLabel = input('After');
  readonly pos = signal(50);
}
