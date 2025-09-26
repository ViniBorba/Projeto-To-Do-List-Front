import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../environments/environment';
import { Router } from '@angular/router';
import { Observable, throwError } from 'rxjs';
import { map, tap, catchError } from 'rxjs/operators';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private KEY = 'todo.jwt';

  constructor(private http: HttpClient, private router: Router) {}

  login(username: string, password: string): Observable<string> {
    return this.http.post<any>(`${environment.apiBase}/auth/login`, { username, password }).pipe(
      map((body) => body?.token ?? body?.access_token ?? body?.jwt ?? ''),
      tap((token) => {
        if (!token) throw new Error('Token não retornado pelo backend');
        localStorage.setItem(this.KEY, token);
      }),
      catchError((err) => {
        console.error('Falha no login:', err);
        return throwError(() => err);
      })
    );
  }

  register(username: string, password: string) {
    return this.http.post(`${environment.apiBase}/auth/register`, { username, password });
  }

  token(): string | null { return localStorage.getItem(this.KEY); }
  isLogged(): boolean { return !!this.token(); }
  logout() { localStorage.removeItem(this.KEY); this.router.navigate(['/login']); }
}
