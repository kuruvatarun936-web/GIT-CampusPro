import { CommonModule } from '@angular/common';
import { Component, signal } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../core/services/auth.service';
import { LoaderComponent } from '../../shared/components/loader/loader.component';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, LoaderComponent],
  template: `
    <section class="login-shell">
      <div class="brand-panel">
        <div class="brand-mark">GT</div>
        <h1>GTI CampusPro</h1>
        <p class="tagline">Assess • Train • Place</p>
        <p class="summary">A secure enterprise experience for colleges, students, assessments, and placements.</p>
        <div class="illustration-card">
          <div class="pulse"></div>
          <div class="grid-lines"></div>
        </div>
      </div>

      <div class="login-card">
        <div class="card-header">
          <p class="eyebrow">Secure Access</p>
          <h2>Welcome back</h2>
          <p>Sign in to continue to your campus operations workspace.</p>
        </div>

        <form [formGroup]="loginForm" (ngSubmit)="submit()">
          <div class="form-group">
            <label for="username">Email or Username</label>
            <input id="username" formControlName="username" placeholder="admin" />
          </div>

          <div class="form-group">
            <label for="password">Password</label>
            <div class="password-wrap">
              <input [type]="showPassword() ? 'text' : 'password'" id="password" formControlName="password" placeholder="admin123" />
              <button type="button" class="toggle-btn" (click)="togglePassword()">
                <i class="fa-solid" [class.fa-eye]="!showPassword()" [class.fa-eye-slash]="showPassword()"></i>
              </button>
            </div>
          </div>

          <div class="form-meta">
            <label class="checkbox-row">
              <input type="checkbox" formControlName="rememberMe" />
              <span>Remember me</span>
            </label>
            <a href="#">Forgot password?</a>
          </div>

          <div class="error-message" *ngIf="errorMessage()">{{ errorMessage() }}</div>

          <button class="primary-btn" type="submit" [disabled]="loginForm.invalid || isSubmitting()">
            <span *ngIf="!isSubmitting(); else loading">Login</span>
            <ng-template #loading>
              <app-loader label="Authenticating..."></app-loader>
            </ng-template>
          </button>
        </form>

        <div class="helper-box">
          <p><strong>Demo credentials</strong></p>
          <p>Username: admin</p>
          <p>Password: admin123</p>
        </div>

        <footer>
          <span>Version 2.0</span>
          <span>© 2026 GTI CampusPro</span>
        </footer>
      </div>
    </section>
  `,
  styles: [
    `.login-shell{display:grid;grid-template-columns:1.05fr .95fr;gap:2rem;max-width:1180px;width:min(100%,1180px);background:rgba(255,255,255,.12);backdrop-filter:blur(22px);border:1px solid rgba(255,255,255,.28);box-shadow:0 25px 70px rgba(2,6,23,.28);border-radius:32px;overflow:hidden;}`,
    `.brand-panel{padding:2.25rem;display:flex;flex-direction:column;justify-content:center;background:linear-gradient(135deg, rgba(255,255,255,.16), rgba(255,255,255,.04));color:white;}`,
    `.brand-mark{width:58px;height:58px;border-radius:18px;background:white;color:#3767ff;display:grid;place-items:center;font-weight:800;font-size:1.3rem;margin-bottom:1rem;}`,
    `h1{font-size:2.1rem;margin:0;}`,
    `.tagline{font-size:1.15rem;letter-spacing:.3em;text-transform:uppercase;margin:0.3rem 0 0;opacity:.85;}`,
    `.summary{margin-top:1rem;max-width:460px;line-height:1.8;color:rgba(255,255,255,.86);}`,
    `.illustration-card{margin-top:1.6rem;min-height:220px;border-radius:24px;background:rgba(6,11,24,.28);position:relative;overflow:hidden;}`,
    `.pulse{position:absolute;inset:20px auto auto 20px;width:140px;height:140px;border-radius:50%;background:radial-gradient(circle, rgba(17,184,199,.45), transparent 70%);animation:pulse 3s infinite;}`,
    `.grid-lines{position:absolute;inset:0;background-image:linear-gradient(rgba(255,255,255,.08) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.08) 1px, transparent 1px);background-size:32px 32px;transform:perspective(600px) rotateX(55deg);}`,
    `.login-card{padding:2.25rem;background:var(--surface-1);display:flex;flex-direction:column;justify-content:center;}`,
    `.card-header h2{margin:.2rem 0 .4rem;font-size:1.7rem;}`,
    `.eyebrow{text-transform:uppercase;letter-spacing:.24em;font-size:.74rem;color:var(--accent);font-weight:700;}`,
    `.form-group{display:flex;flex-direction:column;gap:.45rem;margin-bottom:1rem;}`,
    `label{font-size:.9rem;font-weight:600;color:var(--text-secondary);}`,
    `input{border:1px solid var(--border-color);border-radius:14px;padding:.85rem 1rem;background:var(--surface-2);color:var(--text-primary);}`,
    `.password-wrap{position:relative;}`,
    `.password-wrap input{width:100;padding-right:3rem;}`,
    `.toggle-btn{position:absolute;right:.7rem;top:50%;transform:translateY(-50%);border:0;background:transparent;color:var(--accent);}`,
    `.form-meta{display:flex;justify-content:space-between;align-items:center;margin:0 0 1rem;font-size:.9rem;}`,
    `.checkbox-row{display:flex;align-items:center;gap:.45rem;color:var(--text-secondary);}`,
    `.form-meta a{color:var(--accent);text-decoration:none;}`,
    `.error-message{margin-bottom:1rem;padding:.8rem 1rem;border-radius:14px;background:rgba(239,68,68,.1);color:#dc2626;}`,
    `.primary-btn{border:0;border-radius:999px;padding:0.95rem 1rem;background:linear-gradient(135deg,var(--accent),var(--accent-2));color:white;font-weight:700;display:flex;justify-content:center;}`,
    `.primary-btn:disabled{opacity:.7;cursor:not-allowed;}`,
    `.helper-box{margin-top:1rem;padding:1rem;border-radius:16px;background:var(--surface-2);color:var(--text-secondary);}`,
    `footer{margin-top:1.2rem;display:flex;justify-content:space-between;font-size:.82rem;color:var(--text-muted);}`,
    `@keyframes pulse{0%,100%{transform:scale(.95);opacity:.75;}50%{transform:scale(1.1);opacity:1;}}`,
    `@media (max-width: 900px){.login-shell{grid-template-columns:1fr;}.brand-panel{padding:1.5rem;}}`
  ]
})
export class LoginComponent {
  readonly loginForm: FormGroup;
  readonly showPassword = signal(false);
  readonly isSubmitting = signal(false);
  readonly errorMessage = signal('');

  constructor(
    private readonly fb: FormBuilder,
    private readonly auth: AuthService,
    private readonly router: Router
  ) {
    this.loginForm = this.fb.group({
      username: ['', [Validators.required]],
      password: ['', [Validators.required]],
      rememberMe: [true]
    });
  }

  togglePassword(): void {
    this.showPassword.set(!this.showPassword());
  }

  submit(): void {
    if (this.loginForm.invalid) {
      this.loginForm.markAllAsTouched();
      return;
    }

    this.isSubmitting.set(true);
    this.errorMessage.set('');

    window.setTimeout(() => {
      const { username, password } = this.loginForm.value;
      const success = this.auth.login(username, password);

      if (success) {
        this.router.navigateByUrl('/dashboard');
        return;
      }

      this.errorMessage.set('Invalid credentials. Please use admin / admin123.');
      this.isSubmitting.set(false);
    }, 700);
  }
}
