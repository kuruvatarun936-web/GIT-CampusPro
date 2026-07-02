import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-loader',
  standalone: true,
  template: `
    <div class="loader-shell" role="status" aria-live="polite">
      <div class="spinner"></div>
      <span>{{ label }}</span>
    </div>
  `,
  styles: [
    `.loader-shell{display:flex;flex-direction:column;align-items:center;gap:.75rem;color:var(--text-secondary);}`,
    `.spinner{width:44px;height:44px;border-radius:50%;border:3px solid rgba(55,103,255,.18);border-top-color:var(--accent);animation:spin 1s linear infinite;}`,
    `@keyframes spin{to{transform:rotate(360deg);}}`
  ]
})
export class LoaderComponent {
  @Input() label = 'Please wait...';
}
