import { Component, OnInit, inject, signal } from '@angular/core';
import { Header } from './layout/header/header';
import { Home } from './pages/home/home';
import { AuthModal } from './components/auth-modal/auth-modal';
import { AuthApiService } from './services/auth-api.service';

@Component({
  selector: 'app-root',
  imports: [Header, Home, AuthModal],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App implements OnInit {
  private readonly auth = inject(AuthApiService);

  authOpen = signal(false);
  authMode = signal<'login' | 'register'>('login');

  ngOnInit(): void {
    if (this.auth.accessToken()) {
      this.auth.getMe().subscribe({ error: () => {} });
    }
  }

  openAuth(mode: 'login' | 'register'): void {
    this.authMode.set(mode);
    this.authOpen.set(true);
  }
}
