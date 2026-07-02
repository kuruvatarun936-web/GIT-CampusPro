import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-page-header',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="page-header">
      <div>
        <p class="eyebrow">{{ eyebrow }}</p>
        <h2>{{ title }}</h2>
      </div>
      <div class="actions" *ngIf="actions?.length">
        <button *ngFor="let action of actions" type="button" class="secondary-btn" (click)="action.onClick?.()">{{ action.label }}</button>
      </div>
    </div>
  `,
  styles: [
    `.page-header{display:flex;justify-content:space-between;align-items:center;gap:1rem;margin-bottom:1rem;}`,
    `.eyebrow{text-transform:uppercase;letter-spacing:.2em;font-size:.72rem;color:var(--text-muted);margin:0 0 .25rem;}`,
    `h2{margin:0;font-size:1.35rem;font-weight:700;}`,
    `.actions{display:flex;gap:.6rem;flex-wrap:wrap;}`,
    `.secondary-btn{border:1px solid var(--border-color);background:var(--surface-1);color:var(--text-primary);padding:.7rem 1rem;border-radius:999px;}`
  ]
})
export class PageHeaderComponent {
  @Input() eyebrow = 'Overview';
  @Input() title = 'Page';
  @Input() actions: Array<{ label: string; onClick?: () => void }> = [];
}
