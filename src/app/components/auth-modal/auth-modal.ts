import { Component, EventEmitter, Input, OnInit, Output, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AuthApiService } from '../../services/auth-api.service';

@Component({
  selector: 'app-auth-modal',
  imports: [FormsModule],
  templateUrl: './auth-modal.html',
  styleUrl: './auth-modal.css',
})
export class AuthModal implements OnInit {
  private readonly auth = inject(AuthApiService);

  @Input() initialMode: 'login' | 'register' = 'login';
  @Output() closeModal = new EventEmitter<void>();

  mode: 'login' | 'register' | 'verify' | 'forgot' = 'login';

  firstName = '';
  lastName = '';
  email = '';
  password = '';
  verifyCode = '';
  resetToken = '';
  newPassword = '';

  message = '';
  isError = false;
  loading = false;

  ngOnInit(): void {
    this.mode = this.initialMode;
  }

  submit(): void {
    this.message = '';
    this.isError = false;
    this.loading = true;

    if (this.mode === 'register') {
      this.auth
        .register({
          firstName: this.firstName.trim(),
          lastName: this.lastName.trim(),
          email: this.email.trim(),
          password: this.password,
        })
        .subscribe({
          next: () => {
            this.loading = false;
            this.message = 'რეგისტრაცია წარმატებით დასრულდა. გადაამოწმეთ ელ-ფოსტა.';
            this.mode = 'verify';
          },
          error: (err) => {
            this.loading = false;
            this.isError = true;
            this.message = err?.error?.message ?? 'რეგისტრაციის შეცდომა.';
          },
        });
      return;
    }

    if (this.mode === 'login') {
      this.auth.login({ email: this.email.trim(), password: this.password }).subscribe({
        next: () => {
          this.auth.getMe().subscribe({ error: () => {} });
          this.loading = false;
          this.message = 'წარმატებით შეხვედით.';
          setTimeout(() => this.closeModal.emit(), 600);
        },
        error: (err) => {
          this.loading = false;
          this.isError = true;
          this.message = err?.error?.message ?? 'ავტორიზაციის შეცდომა.';
        },
      });
      return;
    }

    if (this.mode === 'verify') {
      this.auth.verifyEmail({ email: this.email.trim(), code: this.verifyCode.trim() }).subscribe({
        next: () => {
          this.loading = false;
          this.message = 'ელ-ფოსტა დადასტურდა. ახლა შეგიძლიათ შესვლა.';
          this.mode = 'login';
        },
        error: (err) => {
          this.loading = false;
          this.isError = true;
          this.message = err?.error?.message ?? 'დადასტურების შეცდომა.';
        },
      });
      return;
    }

    if (this.mode === 'forgot') {
      if (!this.resetToken) {
        this.auth.forgetPassword(this.email.trim()).subscribe({
          next: () => {
            this.loading = false;
            this.message = 'აღდგენის კოდი გაიგზავნა ელ-ფოსტაზე.';
          },
          error: (err) => {
            this.loading = false;
            this.isError = true;
            this.message = err?.error?.message ?? 'მოთხოვნის შეცდომა.';
          },
        });
      } else {
        this.auth
          .resetPassword({
            email: this.email.trim(),
            token: this.resetToken.trim(),
            newPassword: this.newPassword,
          })
          .subscribe({
            next: () => {
              this.loading = false;
              this.message = 'პაროლი განახლდა.';
              this.mode = 'login';
            },
            error: (err) => {
              this.loading = false;
              this.isError = true;
              this.message = err?.error?.message ?? 'პაროლის აღდგენის შეცდომა.';
            },
          });
      }
    }
  }
}
