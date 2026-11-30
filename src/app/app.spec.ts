import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { provideRouter } from '@angular/router';
import { HomePage } from './home/home';
import { DEFAULTS, mergeDeep } from './core/site-data';

describe('HomePage', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HomePage],
      providers: [provideHttpClient(), provideHttpClientTesting(), provideRouter([])],
    }).compileComponents();
  });

  it('renders the brand and default content before the API answers', async () => {
    const fixture = TestBed.createComponent(HomePage);
    await fixture.whenStable();
    const el = fixture.nativeElement as HTMLElement;
    expect(el.querySelector('.brand-name')?.textContent).toContain('DenCity');
    expect(el.querySelector('h1')?.textContent).toContain(DEFAULTS.content.ka.hero.title2);
  });

  it('applies content returned by the API', async () => {
    const fixture = TestBed.createComponent(HomePage);
    const http = TestBed.inject(HttpTestingController);
    http.expectOne((r) => r.url.endsWith('/api/site')).flush({
      content: { ka: { hero: { title2: 'ახალი სათაური' } } },
      settings: { instagram: 'https://instagram.com/dencity' },
    });
    await fixture.whenStable();
    fixture.detectChanges();
    const el = fixture.nativeElement as HTMLElement;
    expect(el.querySelector('h1')?.textContent).toContain('ახალი სათაური');
    expect(el.querySelector('a.social[href="https://instagram.com/dencity"]')).toBeTruthy();
  });
});

describe('mergeDeep', () => {
  it('keeps defaults for missing keys and replaces arrays whole', () => {
    const out = mergeDeep({ a: 'x', b: { c: 'y' }, list: [1, 2] }, { b: {}, list: [3] });
    expect(out).toEqual({ a: 'x', b: { c: 'y' }, list: [3] });
  });
});

describe('PricesPage', () => {
  it('shows default prices, free/on-request labels, and filters by search', async () => {
    const { PricesPage } = await import('./prices/prices');
    await TestBed.configureTestingModule({
      imports: [PricesPage],
      providers: [provideHttpClient(), provideHttpClientTesting(), provideRouter([])],
    }).compileComponents();
    localStorage.setItem('dencity_lang', 'en');
    const fixture = TestBed.createComponent(PricesPage);
    const page = fixture.componentInstance;
    page.langSvc.lang.set('en');
    await fixture.whenStable();
    fixture.detectChanges();
    const el = fixture.nativeElement as HTMLElement;
    expect(el.querySelectorAll('.pr-cat').length).toBe(DEFAULTS.prices.categories.length);
    expect(el.textContent).toContain('Free');
    expect(el.textContent).toContain('1200 – 2000 ₾');
    expect(el.textContent).toContain('from 3000 ₾');

    page.query.set('zirconia');
    fixture.detectChanges();
    expect(el.querySelectorAll('.pr-cat li').length).toBe(1);
    expect(el.querySelector('.pr-ask')?.getAttribute('href')).toContain(encodeURIComponent('Zirconia crown'));
    localStorage.removeItem('dencity_lang');
  });
});
