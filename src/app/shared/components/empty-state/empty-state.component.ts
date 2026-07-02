import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-empty-state',
  standalone: true,
  template: `
    <div class="empty-state">
      <i [class]="icon"></i>
      <h3>{{ title }}</h3>
      <p>{{ message }}</p>
    </div>
  `,
  styles: [
    `.empty-state{display:grid;place-items:center;text-align:center;padding:2rem;border:1px dashed var(--border-color);border-radius:18px;color:var(--text-muted);}`,
    `i{font-size:1.6rem;margin-bottom:.6rem;color:var(--accent);}`
  ]
})
export class EmptyStateComponent {
  @Input() title = 'Nothing here yet';
  @Input() message = 'This section will populate soon.';
  @Input() icon = 'fa-solid fa-box-open';
}
