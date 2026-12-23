import { Component, EventEmitter, Output, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AuthApiService } from '../../services/auth-api.service';

@Component({
  selector: 'app-header',
  imports: [FormsModule],
  templateUrl: './header.html',
  styleUrl: './header.css',
})
export class Header {
  readonly auth = inject(AuthApiService);
  @Output() openAuth = new EventEmitter<'login' | 'register'>();

  stepKeyInput = this.auth.stepKey();

  saveStepKey(): void {
    this.auth.setStepKey(this.stepKeyInput);
  }

  logout(): void {
    this.auth.logout();
  }
}
