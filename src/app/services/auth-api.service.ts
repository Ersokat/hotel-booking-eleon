import { Injectable, inject, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, tap } from 'rxjs';
import {
  AuthTokenResponse,
  ChangePasswordRequest,
  LoginRequest,
  RegisterRequest,
  ResetPasswordRequest,
  UpdateProfileRequest,
  UserProfile,
  VerifyEmailRequest,
} from '../models/booking-api.models';

const STEP_KEY_STORAGE = 'booking_step_key';
const ACCESS_TOKEN_STORAGE = 'booking_access_token';

@Injectable({
  providedIn: 'root',
})
export class AuthApiService {
  private readonly http = inject(HttpClient);
  private readonly baseUrl = 'https://bookingapi.stepacademy.ge';

  readonly stepKey = signal<string>(localStorage.getItem(STEP_KEY_STORAGE) ?? '');
  readonly accessToken = signal<string>(localStorage.getItem(ACCESS_TOKEN_STORAGE) ?? '');
  readonly currentUser = signal<UserProfile | null>(null);

  setStepKey(key: string): void {
    const trimmed = key.trim();
    if (trimmed) {
      localStorage.setItem(STEP_KEY_STORAGE, trimmed);
    } else {
      localStorage.removeItem(STEP_KEY_STORAGE);
    }
    this.stepKey.set(trimmed);
  }

  setAccessToken(token: string): void {
    const trimmed = token.trim();
    if (trimmed) {
      localStorage.setItem(ACCESS_TOKEN_STORAGE, trimmed);
    } else {
      localStorage.removeItem(ACCESS_TOKEN_STORAGE);
    }
    this.accessToken.set(trimmed);
  }

  register(payload: RegisterRequest): Observable<unknown> {
    return this.http.post(`${this.baseUrl}/api/auth/register`, payload);
  }

  login(payload: LoginRequest): Observable<AuthTokenResponse> {
    return this.http.post<AuthTokenResponse>(`${this.baseUrl}/api/auth/login`, payload).pipe(
      tap((res) => {
        const token = res?.accessToken ?? res?.token ?? '';
        if (token) {
          this.setAccessToken(token);
        }
      })
    );
  }

  forgetPassword(email: string): Observable<unknown> {
    return this.http.post(`${this.baseUrl}/api/auth/forget-password/${encodeURIComponent(email)}`, {});
  }

  resendEmailVerification(email: string): Observable<unknown> {
    return this.http.post(
      `${this.baseUrl}/api/auth/resend-email-verification/${encodeURIComponent(email)}`,
      {}
    );
  }

  verifyEmail(payload: VerifyEmailRequest): Observable<unknown> {
    return this.http.put(`${this.baseUrl}/api/auth/verify-email`, payload);
  }

  resetPassword(payload: ResetPasswordRequest): Observable<unknown> {
    return this.http.put(`${this.baseUrl}/api/auth/reset-password`, payload);
  }

  getMe(): Observable<UserProfile> {
    return this.http.get<UserProfile>(`${this.baseUrl}/api/users/me`).pipe(
      tap((profile) => this.currentUser.set(profile))
    );
  }

  updateProfile(payload: UpdateProfileRequest): Observable<unknown> {
    return this.http.put(`${this.baseUrl}/api/users`, payload);
  }

  changePassword(payload: ChangePasswordRequest): Observable<unknown> {
    return this.http.put(`${this.baseUrl}/api/users/change-password`, payload);
  }

  deleteProfile(): Observable<unknown> {
    return this.http.delete(`${this.baseUrl}/api/users/delete-profile`).pipe(
      tap(() => this.logout())
    );
  }

  logout(): void {
    this.setAccessToken('');
    this.currentUser.set(null);
  }
}
