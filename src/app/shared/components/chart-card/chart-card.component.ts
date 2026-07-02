import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-chart-card',
  standalone: true,
  imports: [CommonModule],
  template: `
    <article class="card-shell">
      <div class="card-header">
        <div>
          <p class="eyebrow">{{ eyebrow }}</p>
          <h3>{{ title }}</h3>
        </div>
      </div>
      <div class="chart-body">
        <ng-content></ng-content>
      </div>
    </article>
  `,
  styles: [
    `.card-shell{background:var(--surface-1);border:1px solid var(--border-color);border-radius:20px;padding:1rem;box-shadow:0 10px 25px rgba(0,0,0,.04);height:100%;}`,
    `.card-header{display:flex;justify-content:space-between;align-items:center;margin-bottom:.7rem;}`,
    `.eyebrow{text-transform:uppercase;letter-spacing:.2em;font-size:.72rem;color:var(--text-muted);margin:0 0 .2rem;}`,
    `h3{margin:0;font-size:1rem;font-weight:700;}`,
    `.chart-body{min-height:240px;}`
  ]
})
export class ChartCardComponent {
  @Input() eyebrow = 'Analytics';
  @Input() title = 'Chart';
}
