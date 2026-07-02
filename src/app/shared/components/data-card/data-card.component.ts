import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-data-card',
  standalone: true,
  imports: [CommonModule],
  template: `
    <article class="data-card">
      <div class="card-header">
        <h3>{{ title }}</h3>
        <span *ngIf="badge">{{ badge }}</span>
      </div>
      <ng-content></ng-content>
    </article>
  `,
  styles: [
    `.data-card{background:var(--surface-1);border:1px solid var(--border-color);border-radius:18px;padding:1rem;box-shadow:0 10px 25px rgba(0,0,0,.04);}`,
    `.card-header{display:flex;justify-content:space-between;align-items:center;margin-bottom:.75rem;}`,
    `h3{margin:0;font-size:1rem;font-weight:700;}`,
    `span{font-size:.8rem;padding:.3rem .6rem;border-radius:999px;background:rgba(55,103,255,.12);color:var(--accent);}`
  ]
})
export class DataCardComponent {
  @Input() title = 'Card';
  @Input() badge = '';
}
