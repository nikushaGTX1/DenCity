import { Component, input } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ICONS } from '../core/site-data';

/** Georgian labels for content keys. Unknown keys fall back to the key itself. */
const LABELS: Record<string, string> = {
  nav: 'მენიუ',
  hero: 'მთავარი ბლოკი',
  services: 'სერვისები',
  clinic: 'კლინიკა / გალერეა',
  quote: 'ციტატა',
  why: 'რატომ ჩვენ',
  contact: 'კონტაქტი',
  footer: 'ქვედა ზოლი',
  book: 'ჩაწერის ღილაკი',
  eyebrow: 'მცირე ზედა წარწერა',
  title: 'სათაური',
  title1: 'სათაური — 1-ლი ხაზი',
  title2: 'სათაური — მე-2 ხაზი (ოქროსფერი)',
  text: 'ტექსტი',
  cta: 'მთავარი ღილაკი',
  call: 'დარეკვის ღილაკი',
  badges: 'მოკლე უპირატესობები',
  card: 'ფოტოზე ბარათის წარწერა',
  items: 'ბარათები',
  steps: 'ნაბიჯები',
  icon: 'ხატულა',
  whatsapp: 'WhatsApp ღილაკი',
  viber: 'Viber ღილაკი',
  message: 'WhatsApp-ის მზა შეტყობინება',
  phone: 'წარწერა „ტელეფონი“',
  hours: 'წარწერა „სამუშაო საათები“',
  hoursValue: 'სამუშაო საათები',
  address: 'წარწერა „მისამართი“',
  addressValue: 'მისამართი',
  follow: 'სოც. ქსელების წარწერა',
  tagline: 'ლოგოს ქვეწარწერა',
  rights: 'უფლებების ტექსტი',
  prices: 'ფასების ბმული',
  pricesPage: 'ფასების გვერდი',
  search: 'ძებნის ველი',
  all: 'ღილაკი „ყველა“',
  from: '„-დან“ ({p} = ფასი)',
  free: '„უფასო“',
  onRequest: '„შეთანხმებით“',
  ask: 'შეკითხვის ღილაკი',
  askMessage: 'WhatsApp შეტყობინება სერვისზე',
  empty: '„ვერაფერი მოიძებნა“',
  disclaimer: 'შენიშვნა ფასების ქვეშ',
  ctaTitle: 'ქვედა ბლოკის სათაური',
  ctaText: 'ქვედა ბლოკის ტექსტი',
  home: '„მთავარი“',
  viewAll: 'ღილაკი მთავარ გვერდზე',
  results: 'შედეგები (მანამდე / შემდეგ)',
  doctors: 'ექიმების ბმული',
  doctorsPage: 'ექიმების გვერდი',
  bookMessage: 'WhatsApp შეტყობინება (ბოლოში ემატება ექიმის სახელი)',
  homeTitle: 'მთავარ გვერდზე — სათაური',
  homeText: 'მთავარ გვერდზე — ტექსტი',
  aesthetics: 'ინექციური კოსმეტოლოგია',
  listTitle: 'სიის სათაური',
  list: 'სერვისების სია',
  before: '„მანამდე“',
  after: '„შემდეგ“',
  seo: 'Google / სოც. ქსელების გაზიარება (SEO)',
  description: 'აღწერა (150–160 სიმბოლო)',
};

const LONG_KEYS = new Set(['text', 'quote', 'message', 'description', 'disclaimer']);

type Obj = Record<string, unknown>;

/**
 * Edits a plain JSON object in place: strings become inputs, string arrays become
 * editable lists, object arrays become reorderable cards. Recursive for nested objects.
 */
@Component({
  selector: 'app-field-editor',
  standalone: true,
  imports: [FormsModule],
  template: `
    @for (key of keys(); track key) {
      @let v = obj()[key];
      @if (isString(v)) {
        <label class="f">
          <span>{{ label(key) }}</span>
          @if (key === 'icon') {
            <div class="icon-pick">
              @for (ic of iconKeys; track ic) {
                <button type="button" [class.on]="v === ic" (click)="obj()[key] = ic" [attr.aria-label]="ic">
                  <svg viewBox="0 0 24 24"><path [attr.d]="icons[ic]" /></svg>
                </button>
              }
            </div>
          } @else if (isLong(key, v)) {
            <textarea rows="3" [ngModel]="v" (ngModelChange)="obj()[key] = $event"></textarea>
          } @else {
            <input [ngModel]="v" (ngModelChange)="obj()[key] = $event" />
          }
        </label>
      } @else if (isObjectArray(key, v)) {
        <div class="f">
          <span>{{ label(key) }}</span>
          <div class="cards">
            @for (item of v; track $index; let i = $index, first = $first, last = $last) {
              <div class="card">
                <div class="card-bar">
                  <b>#{{ i + 1 }}</b>
                  <div>
                    <button type="button" class="icon-btn" [disabled]="first" (click)="move(v, i, -1)" title="ზემოთ">↑</button>
                    <button type="button" class="icon-btn" [disabled]="last" (click)="move(v, i, 1)" title="ქვემოთ">↓</button>
                    <button type="button" class="icon-btn danger" (click)="v.splice(i, 1)" title="წაშლა">✕</button>
                  </div>
                </div>
                <app-field-editor [obj]="item" />
              </div>
            }
            <button type="button" class="add" (click)="addCard(v)">+ ბარათის დამატება</button>
          </div>
        </div>
      } @else if (isStringArray(v)) {
        <div class="f">
          <span>{{ label(key) }}</span>
          <div class="list">
            @for (item of v; track $index; let i = $index) {
              <div class="list-row">
                <input [ngModel]="item" (ngModelChange)="v[i] = $event" />
                <button type="button" class="icon-btn danger" (click)="v.splice(i, 1)" title="წაშლა">✕</button>
              </div>
            }
            <button type="button" class="add" (click)="v.push('')">+ დამატება</button>
          </div>
        </div>
      } @else if (isObject(v)) {
        <details class="group" [open]="depth() > 0">
          <summary>{{ label(key) }}</summary>
          <app-field-editor [obj]="v" [depth]="depth() + 1" />
        </details>
      }
    }
  `,
})
export class FieldEditor {
  readonly obj = input.required<Obj>();
  readonly depth = input(0);

  readonly icons = ICONS;
  readonly iconKeys = Object.keys(ICONS);

  keys(): string[] {
    return Object.keys(this.obj());
  }

  label(key: string): string {
    return LABELS[key] ?? key;
  }

  isString(v: unknown): v is string {
    return typeof v === 'string';
  }
  isLong(key: string, v: string): boolean {
    return LONG_KEYS.has(key) || v.length > 70;
  }
  isStringArray(v: unknown): v is string[] {
    return Array.isArray(v) && v.every((x) => typeof x === 'string');
  }
  isObjectArray(key: string, v: unknown): v is Obj[] {
    if (!Array.isArray(v)) return false;
    if (v.length === 0) return key === 'items';
    return v.every((x) => typeof x === 'object' && x !== null);
  }
  isObject(v: unknown): v is Obj {
    return typeof v === 'object' && v !== null && !Array.isArray(v);
  }

  move(arr: unknown[], i: number, dir: number): void {
    const j = i + dir;
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }

  addCard(arr: Obj[]): void {
    const blank: Obj = {};
    for (const [k, v] of Object.entries(arr[0] ?? { icon: 'tooth', title: '', text: '' })) {
      blank[k] = k === 'icon' ? v : '';
    }
    arr.push(blank);
  }
}
