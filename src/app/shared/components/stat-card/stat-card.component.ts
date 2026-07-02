import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-stat-card',
  standalone: true,
  imports: [CommonModule],
  template: `
    <article class="stat-card">
      <div class="stat-icon"><i [class]="icon"></i></div>
      <div>
        <p class="label">{{ label }}</p>
        <h3>{{ value }}</h3>
        <span *ngIf="trend" class="trend">{{ trend }}</span>
      </div>
    </article>
  `,
  styles: [
    `.stat-card{display:flex;gap:1rem;padding:1.1rem 1.2rem;background:var(--surface-1);border:1px solid var(--border-color);border-radius:18px;box-shadow:0 10px 25px rgba(0,0,0,.04);}`,
    `.stat-icon{width:46px;height:46px;border-radius:14px;display:grid;place-items:center;background:linear-gradient(135deg,var(--accent),var(--accent-2));color:white;}`,
    `.label{margin:0 0 .2rem;color:var(--text-muted);font-size:.85rem;}`,
    `h3{margin:0;font-size:1.35rem;font-weight:700;}`,
    `.trend{display:inline-block;margin-top:.3rem;color:var(--accent);font-size:.8rem;font-weight:600;}`
  ]
})
export class StatCardComponent {
  @Input() label = '';
  @Input() value: string | number = '';
  @Input() icon = 'fa-solid fa-chart-line';
  @Input() trend = '';
}
