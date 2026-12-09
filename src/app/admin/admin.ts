import { Component, computed, inject, signal } from '@angular/core';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { FormsModule } from '@angular/forms';
import { firstValueFrom } from 'rxjs';
import { environment } from '../../environments/environment';
import { AuthService } from '../core/auth.service';
import { SiteService } from '../core/site.service';
import { SeoService } from '../core/seo.service';
import { GalleryItem, ICONS, Lang, SiteData, Span } from '../core/site-data';
import { Localized, PriceCategory, PriceItem } from '../core/prices-data';
import { Doctor, photoStyle } from '../core/doctors-data';
import { FieldEditor } from './field-editor';

type ResultSlot = { result: number; side: 'before' | 'after' };
type DoctorSlot = { doctor: number };
type Tab = 'texts' | 'prices' | 'doctors' | 'results' | 'photos' | 'contacts' | 'password';
type Slot = 'hero' | 'storefront' | 'quote';

interface Media {
  id: string;
  url: string;
  fileName: string;
  size: number;
  contentType?: string;
}

const MAX_VIDEO_MB = 50;
const isVideo = (m: { contentType?: string } | null | undefined) => !!m?.contentType?.startsWith('video/');

const API = environment.apiUrl;

@Component({
  selector: 'app-admin',
  standalone: true,
  imports: [FormsModule, FieldEditor],
  templateUrl: './admin.html',
  styleUrl: './admin.css',
})
export class AdminPage {
  private readonly http = inject(HttpClient);
  private readonly site = inject(SiteService);
  readonly auth = inject(AuthService);
  readonly url = SiteService.url;
  readonly isVideo = isVideo;

  readonly tabs: { id: Tab; label: string; icon: string }[] = [
    { id: 'texts', label: 'ტექსტები', icon: 'M4 6h16M4 12h16M4 18h10' },
    { id: 'prices', label: 'ფასები', icon: 'M20 12 12 20 4 12V4h8l8 8ZM8 8h.01' },
    { id: 'doctors', label: 'ექიმები', icon: 'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8ZM4 21a8 8 0 0 1 16 0M12 15v4M10 17h4' },
    { id: 'results', label: 'შედეგები', icon: 'M3 5h8v14H3zM13 5h8v14h-8zM7 9v6M17 9v6' },
    { id: 'photos', label: 'ფოტოები', icon: 'M4 5h16v14H4zM4 15l4-4 5 5 3-3 4 4M15 9h.01' },
    { id: 'contacts', label: 'კონტაქტი და სოც. ქსელები', icon: 'M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2' },
    { id: 'password', label: 'პაროლი', icon: 'M6 11h12v10H6zM8 11V7a4 4 0 0 1 8 0v4' },
  ];
  readonly spans: { v: Span; label: string }[] = [
    { v: '', label: 'ჩვეულებრივი' },
    { v: 'tall', label: 'მაღალი' },
    { v: 'wide', label: 'ფართო' },
    { v: 'big', label: 'დიდი' },
  ];
  readonly slots: { id: Slot; label: string; hint: string }[] = [
    { id: 'hero', label: 'მთავარი ფოტო', hint: 'პირველ ეკრანზე, თაღოვან ჩარჩოში (ვერტიკალური ჯობია)' },
    { id: 'storefront', label: 'შესასვლელის ფოტო', hint: 'კონტაქტის სექციაში (ჰორიზონტალური)' },
    { id: 'quote', label: 'ციტატის ფონი', hint: 'ბუნდოვანი ფონი ციტატის უკან' },
  ];

  // ---------- state ----------
  readonly tab = signal<Tab>('texts');
  readonly lang = signal<Lang>('ka');
  readonly draft = signal<SiteData | null>(null);
  readonly media = signal<Media[]>([]);
  readonly busy = signal(false);
  readonly uploading = signal(0);
  readonly toast = signal<{ ok: boolean; text: string } | null>(null);
  readonly picker = signal<Slot | 'gallery' | ResultSlot | DoctorSlot | null>(null);
  readonly menuOpen = signal(false);

  readonly content = computed(() => {
    const d = this.draft();
    return d ? (d.content[this.lang()] as unknown as Record<string, unknown>) : null;
  });

  // login form
  password = '';
  readonly loginError = signal('');
  // password form
  pw = { current: '', next: '', confirm: '' };

  constructor() {
    inject(SeoService).noindex();
    document.documentElement.dir = 'ltr';
    document.documentElement.lang = 'ka';
    if (this.auth.token()) this.init();
  }

  async login(): Promise<void> {
    if (!this.password) return;
    this.busy.set(true);
    this.loginError.set('');
    try {
      await firstValueFrom(this.auth.login(this.password));
      this.password = '';
      await this.init();
    } catch (e) {
      const s = (e as HttpErrorResponse).status;
      this.loginError.set(
        s === 401 ? 'პაროლი არასწორია' : s === 429 ? 'ძალიან ბევრი მცდელობა — სცადეთ 1 წუთში' : 'სერვერთან კავშირი ვერ დამყარდა',
      );
    } finally {
      this.busy.set(false);
    }
  }

  logout(): void {
    this.auth.logout();
    this.draft.set(null);
  }

  private async init(): Promise<void> {
    const data = await this.site.load();
    this.draft.set(structuredClone(data));
    await this.loadMedia();
    this.fixSlotKinds();
  }

  private async loadMedia(): Promise<void> {
    try {
      this.media.set(await firstValueFrom(this.http.get<Media[]>(`${API}/api/admin/media`)));
    } catch (e) {
      this.fail(e);
    }
  }

  // ---------- saving ----------
  async save(keys: (keyof SiteData)[]): Promise<void> {
    const d = this.draft();
    if (!d) return;
    this.busy.set(true);
    try {
      for (const k of keys) {
        await firstValueFrom(this.http.put(`${API}/api/admin/site/${k}`, d[k]));
      }
      this.site.data.set(structuredClone(d));
      this.notify(true, 'შენახულია ✓');
    } catch (e) {
      this.fail(e);
    } finally {
      this.busy.set(false);
    }
  }

  async resetTexts(): Promise<void> {
    if (!confirm('ტექსტები დაუბრუნდეს საწყის ვერსიას? შეუნახავი ცვლილებები დაიკარგება.')) return;
    const { DEFAULTS } = await import('../core/site-data');
    const d = this.draft()!;
    d.content[this.lang()] = structuredClone(DEFAULTS.content[this.lang()]);
    this.draft.set({ ...d });
  }

  async changePassword(): Promise<void> {
    if (this.pw.next.length < 8) return this.notify(false, 'ახალი პაროლი მინიმუმ 8 სიმბოლო უნდა იყოს');
    if (this.pw.next !== this.pw.confirm) return this.notify(false, 'პაროლები არ ემთხვევა');
    this.busy.set(true);
    try {
      await firstValueFrom(
        this.http.post(`${API}/api/admin/password`, { current: this.pw.current, next: this.pw.next }),
      );
      this.pw = { current: '', next: '', confirm: '' };
      this.notify(true, 'პაროლი შეიცვალა ✓');
    } catch (e) {
      this.fail(e);
    } finally {
      this.busy.set(false);
    }
  }

  // ---------- prices ----------
  readonly iconKeys = Object.keys(ICONS);
  readonly icons = ICONS;
  readonly langTabs: { id: Lang; label: string }[] = [
    { id: 'ka', label: 'ქართული' },
    { id: 'en', label: 'English' },
    { id: 'ru', label: 'Русский' },
    { id: 'he', label: 'עברית' },
  ];

  private blank(): Localized {
    return { ka: '', en: '', ru: '', he: '' };
  }

  private touch(): void {
    this.draft.set({ ...this.draft()! });
  }

  addCategory(): void {
    this.draft()!.prices.categories.push({ icon: 'tooth', name: this.blank(), items: [this.newItem()] });
    this.touch();
  }

  removeCategory(i: number): void {
    const c = this.draft()!.prices.categories[i];
    if (!confirm(`წავშალოთ კატეგორია „${c.name.ka || '—'}“ და მისი ${c.items.length} პოზიცია?`)) return;
    this.draft()!.prices.categories.splice(i, 1);
    this.touch();
  }

  moveCategory(i: number, dir: number): void {
    this.swap(this.draft()!.prices.categories, i, dir);
  }

  newItem(): PriceItem {
    return { name: this.blank(), note: this.blank(), price: '', priceTo: '', from: false };
  }

  addItem(c: PriceCategory): void {
    c.items.push(this.newItem());
    this.touch();
  }

  removePriceItem(c: PriceCategory, i: number): void {
    c.items.splice(i, 1);
    this.touch();
  }

  moveItemIn(c: PriceCategory, i: number, dir: number): void {
    this.swap(c.items, i, dir);
  }

  private swap<T>(arr: T[], i: number, dir: number): void {
    const j = i + dir;
    if (j < 0 || j >= arr.length) return;
    [arr[i], arr[j]] = [arr[j], arr[i]];
    this.touch();
  }

  /** Keeps only digits and one decimal point, so the site always shows a clean number. */
  cleanNumber(v: string): string {
    return (v ?? '').replace(/[^\d.]/g, '');
  }

  // ---------- doctors ----------
  addDoctor(): void {
    const blank = (): Localized => ({ ka: '', en: '', ru: '', he: '' });
    const doc: Doctor = { photo: '', name: blank(), role: blank(), bio: blank(), years: '', instagram: '' };
    this.draft()!.doctors.push(doc);
    this.touch();
  }

  removeDoctor(i: number): void {
    const d = this.draft()!.doctors[i];
    if (!confirm(`წავშალოთ ექიმი „${d.name.ka || '—'}“?`)) return;
    this.draft()!.doctors.splice(i, 1);
    this.touch();
  }

  moveDoctor(i: number, dir: number): void {
    this.swap(this.draft()!.doctors, i, dir);
  }

  setDoctorPhoto(i: number, src: string): void {
    const d = this.draft()!.doctors[i];
    d.photo = src;
    delete d.posX;
    delete d.posY;
    delete d.zoom;
    this.touch();
  }

  readonly photoStyle = photoStyle;
  private drag: { doc: Doctor; x: number; y: number; w: number; h: number; px: number; py: number } | null = null;

  /** Drag the photo inside the preview; moving it right reveals more of its left side. */
  startDrag(ev: PointerEvent, doc: Doctor): void {
    if (!doc.photo) return;
    const el = ev.currentTarget as HTMLElement;
    el.setPointerCapture(ev.pointerId);
    const r = el.getBoundingClientRect();
    this.drag = { doc, x: ev.clientX, y: ev.clientY, w: r.width, h: r.height, px: doc.posX ?? 50, py: doc.posY ?? 18 };
    ev.preventDefault();
  }

  moveDrag(ev: PointerEvent): void {
    const g = this.drag;
    if (!g) return;
    const zoom = (g.doc.zoom ?? 100) / 100;
    const clamp = (v: number) => Math.round(Math.min(100, Math.max(0, v)));
    g.doc.posX = clamp(g.px - ((ev.clientX - g.x) / g.w) * 100 / zoom);
    g.doc.posY = clamp(g.py - ((ev.clientY - g.y) / g.h) * 100 / zoom);
    this.touch();
  }

  endDrag(): void {
    this.drag = null;
  }

  setZoom(doc: Doctor, value: number): void {
    doc.zoom = Math.min(250, Math.max(100, Math.round(value)));
    this.touch();
  }

  resetPosition(doc: Doctor): void {
    delete doc.posX;
    delete doc.posY;
    delete doc.zoom;
    this.touch();
  }

  async onDoctorFile(ev: Event, i: number): Promise<void> {
    const inputEl = ev.target as HTMLInputElement;
    const file = inputEl.files?.[0];
    inputEl.value = '';
    if (!file) return;
    const m = await this.upload(file);
    if (m) {
      this.setDoctorPhoto(i, m.url);
      this.notify(true, 'ატვირთულია — არ დაგავიწყდეთ „შენახვა“');
    }
  }

  // ---------- results (before / after) ----------
  readonly sides = ['before', 'after'] as const;

  addResult(): void {
    this.draft()!.results.push({ before: '', after: '', title: { ka: '', en: '', ru: '', he: '' } });
    this.touch();
  }

  removeResult(i: number): void {
    if (!confirm('წავშალოთ ეს შედეგი?')) return;
    this.draft()!.results.splice(i, 1);
    this.touch();
  }

  moveResult(i: number, dir: number): void {
    this.swap(this.draft()!.results, i, dir);
  }

  setResult(i: number, side: 'before' | 'after', src: string): void {
    this.draft()!.results[i][side] = src;
    this.touch();
  }

  async onResultFile(ev: Event, i: number, side: 'before' | 'after'): Promise<void> {
    const inputEl = ev.target as HTMLInputElement;
    const file = inputEl.files?.[0];
    inputEl.value = '';
    if (!file) return;
    const m = await this.upload(file);
    if (m) {
      this.setResult(i, side, m.url);
      this.notify(true, 'ატვირთულია — არ დაგავიწყდეთ „შენახვა“');
    }
  }

  // ---------- photos ----------
  async onFiles(ev: Event, target: Slot | 'gallery' | 'library'): Promise<void> {
    const inputEl = ev.target as HTMLInputElement;
    const files = Array.from(inputEl.files ?? []);
    inputEl.value = '';
    for (const f of files) {
      const m = await this.upload(f);
      if (!m) continue;
      if (target === 'gallery') this.addToGallery(m.url, isVideo(m));
      else if (target === 'library') continue;
      else this.setSlot(target, m.url, isVideo(m));
    }
    if (files.length && target !== 'library') this.notify(true, 'ატვირთულია — არ დაგავიწყდეთ „შენახვა“');
  }

  private async upload(file: File): Promise<Media | null> {
    const video = file.type.startsWith('video/');
    if (video && file.size > MAX_VIDEO_MB * 1024 * 1024) {
      this.notify(false, `ვიდეო ძალიან დიდია (მაქს. ${MAX_VIDEO_MB} MB) — შეამცირეთ ან დაჭერით`);
      return null;
    }
    this.uploading.update((n) => n + 1);
    try {
      const fd = new FormData();
      if (video) fd.append('file', file, file.name);
      else fd.append('file', await this.shrink(file), file.name.replace(/\.\w+$/, '') + '.jpg');
      const m = await firstValueFrom(this.http.post<Media>(`${API}/api/admin/media`, fd));
      this.media.update((list) => [m, ...list]);
      return m;
    } catch (e) {
      this.fail(e);
      return null;
    } finally {
      this.uploading.update((n) => n - 1);
    }
  }

  /** Phone photos are often 4–8 MB; scale to ≤2000px JPEG so pages stay fast. */
  private async shrink(file: File): Promise<Blob> {
    if (file.type === 'image/gif') return file;
    const bmp = await createImageBitmap(file).catch(() => null);
    if (!bmp) return file;
    const scale = Math.min(1, 2000 / Math.max(bmp.width, bmp.height));
    const canvas = document.createElement('canvas');
    canvas.width = Math.round(bmp.width * scale);
    canvas.height = Math.round(bmp.height * scale);
    canvas.getContext('2d')!.drawImage(bmp, 0, 0, canvas.width, canvas.height);
    bmp.close();
    return new Promise((res) => canvas.toBlob((b) => res(b ?? file), 'image/jpeg', 0.85));
  }

  setSlot(slot: Slot, src: string, video = false): void {
    const d = this.draft()!;
    const kinds = { ...(d.images.kinds ?? {}) };
    if (video) kinds[slot] = 'video';
    else delete kinds[slot];
    d.images = { ...d.images, [slot]: src, kinds };
    this.draft.set({ ...d });
  }

  /** A slot holds a video if it says so, or (older saves) if its file is a video in the library. */
  slotIsVideo(slot: Slot): boolean {
    const d = this.draft();
    if (!d) return false;
    if (d.images.kinds?.[slot] === 'video') return true;
    return isVideo(this.media().find((m) => m.url === d.images[slot]));
  }

  /** Older saves have no kinds: fill them in from the library so the site plays the video. */
  private fixSlotKinds(): void {
    const d = this.draft();
    if (!d) return;
    const kinds = { ...(d.images.kinds ?? {}) };
    let changed = false;
    for (const s of ['hero', 'storefront', 'quote'] as Slot[]) {
      if (kinds[s] !== 'video' && isVideo(this.media().find((m) => m.url === d.images[s]))) {
        kinds[s] = 'video';
        changed = true;
      }
    }
    if (changed) this.draft.set({ ...d, images: { ...d.images, kinds } });
  }

  addToGallery(src: string, video = false): void {
    const d = this.draft()!;
    d.gallery = [...d.gallery, video ? { src, span: '', kind: 'video' } : { src, span: '' }];
    this.draft.set({ ...d });
  }

  pick(src: string, video = false): void {
    const p = this.picker();
    if (video && p !== 'gallery' && (typeof p === 'object' || p === null)) {
      this.notify(false, 'ვიდეო შეიძლება გალერეაში და ძირითად ფოტოებში');
      return;
    }
    if (p === 'gallery') {
      this.addToGallery(src, video);
      this.picker.set(null);
      return;
    }
    if (p && typeof p === 'object' && 'doctor' in p) this.setDoctorPhoto(p.doctor, src);
    else if (p && typeof p === 'object') this.setResult(p.result, p.side, src);
    else if (p) this.setSlot(p, src, video);
    this.picker.set(null);
  }

  moveItem(i: number, dir: number): void {
    const d = this.draft()!;
    const g = [...d.gallery];
    const j = i + dir;
    if (j < 0 || j >= g.length) return;
    [g[i], g[j]] = [g[j], g[i]];
    d.gallery = g;
    this.draft.set({ ...d });
  }

  removeItem(i: number): void {
    const d = this.draft()!;
    d.gallery = d.gallery.filter((_, k) => k !== i);
    this.draft.set({ ...d });
  }

  setSpan(item: GalleryItem, span: Span): void {
    item.span = span;
    this.draft.set({ ...this.draft()! });
  }

  /** Every image the draft (and so the site, once saved) still points at. */
  readonly usedSrc = computed(() => {
    const d = this.draft();
    return new Set(
      d
        ? [...d.gallery.map((g) => g.src), ...Object.values(d.images), ...d.results.flatMap((r) => [r.before, r.after]), ...d.doctors.map((x) => x.photo)]
        : [],
    );
  });

  /** Library = uploaded media plus the bundled photos that ship with the site. */
  readonly library = computed(() => {
    const bundled = [
      'reception-wide', 'reception', 'waiting', 'cabinet-1', 'cabinet-2', 'cabinet-3',
      'hallway', 'corridor', 'doors', 'exterior',
    ].map((n) => ({ id: n, url: `images/${n}.jpg`, fileName: n, size: 0, bundled: true, contentType: 'image/jpeg' }));
    return [...this.media().map((m) => ({ ...m, bundled: false })), ...bundled];
  });

  async deleteMedia(m: Media): Promise<void> {
    if (this.usedSrc().has(m.url)) {
      return this.notify(false, 'ეს ფოტო საიტზე გამოიყენება — ჯერ ამოიღეთ გალერეიდან ან ჩაანაცვლეთ');
    }
    if (!confirm('წავშალოთ ფოტო სამუდამოდ?')) return;
    try {
      await firstValueFrom(this.http.delete(`${API}/api/admin/media/${m.id}`));
      this.media.update((list) => list.filter((x) => x.id !== m.id));
    } catch (e) {
      this.fail(e);
    }
  }

  // ---------- helpers ----------
  private notify(ok: boolean, text: string): void {
    this.toast.set({ ok, text });
    setTimeout(() => this.toast.set(null), 3500);
  }

  private fail(e: unknown): void {
    const err = e as HttpErrorResponse;
    if (err.status === 401) {
      this.logout();
      this.loginError.set('სესია ამოიწურა — შედით თავიდან');
      return;
    }
    const detail = (err.error as { detail?: string; title?: string } | null)?.detail ?? (err.error as { title?: string })?.title;
    this.notify(false, detail ? `შეცდომა: ${detail}` : 'შეცდომა — სცადეთ თავიდან');
  }
}
