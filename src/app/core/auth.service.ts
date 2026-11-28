import { HttpClient, HttpInterceptorFn } from '@angular/common/http';
import { Injectable, inject, signal } from '@angular/core';
import { tap } from 'rxjs';
import { environment } from '../../environments/environment';

const KEY = 'dencity_admin';

interface Session {
  token: string;
  expires: string;
}

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly http = inject(HttpClient);
  readonly token = signal<string | null>(this.restore());

  login(password: string) {
    return this.http
      .post<Session>(`${environment.apiUrl}/api/auth/login`, { password })
      .pipe(
        tap((s) => {
          localStorage.setItem(KEY, JSON.stringify(s));
          this.token.set(s.token);
        }),
      );
  }

  logout(): void {
    localStorage.removeItem(KEY);
    this.token.set(null);
  }

  private restore(): string | null {
    try {
      const s = JSON.parse(localStorage.getItem(KEY) ?? 'null') as Session | null;
      if (s && new Date(s.expires) > new Date()) return s.token;
    } catch {
      /* corrupt entry */
    }
    localStorage.removeItem(KEY);
    return null;
  }
}

/** Adds the admin token to API admin calls only. */
export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const token = inject(AuthService).token();
  if (token && req.url.startsWith(`${environment.apiUrl}/api/admin`)) {
    req = req.clone({ setHeaders: { Authorization: `Bearer ${token}` } });
  }
  return next(req);
};
