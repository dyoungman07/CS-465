import { Injectable } from '@angular/core';
import { Observable, tap } from 'rxjs';
import { AuthResponse } from '../models/auth-response';
import { TripService } from './trip.service';

@Injectable({ providedIn: 'root' })
export class AuthenticationService {
  private readonly tokenKey = 'travlr-token';

  constructor(private tripService: TripService) {}

  getToken(): string {
    return localStorage.getItem(this.tokenKey) || '';
  }

  login(email: string, password: string): Observable<AuthResponse> {
    return this.tripService.login(email, password).pipe(
      tap((response) => localStorage.setItem(this.tokenKey, response.token))
    );
  }

  logout(): void {
    localStorage.removeItem(this.tokenKey);
  }

  isLoggedIn(): boolean {
    const token = this.getToken();
    if (!token) {
      return false;
    }

    try {
      const encodedPayload = token.split('.')[1];
      if (!encodedPayload) {
        this.logout();
        return false;
      }

      const base64 = encodedPayload.replace(/-/g, '+').replace(/_/g, '/');
      const paddedBase64 = base64.padEnd(Math.ceil(base64.length / 4) * 4, '=');
      const payload = JSON.parse(atob(paddedBase64)) as { exp?: number };
      const valid = typeof payload.exp === 'number' && payload.exp > Date.now() / 1000;

      if (!valid) {
        this.logout();
      }

      return valid;
    } catch {
      this.logout();
      return false;
    }
  }
}
