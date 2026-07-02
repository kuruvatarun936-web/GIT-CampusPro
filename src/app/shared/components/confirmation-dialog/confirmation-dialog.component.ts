import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'app-confirmation-dialog',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="dialog-backdrop" *ngIf="visible">
      <div class="dialog-card">
        <h3>{{ title }}</h3>
        <p>{{ message }}</p>
        <div class="actions">
          <button type="button" class="secondary-btn" (click)="cancel.emit()">Cancel</button>
          <button type="button" class="primary-btn" (click)="confirm.emit()">Confirm</button>
        </div>
      </div>
    </div>
  `,
  styles: [
    `.dialog-backdrop{position:fixed;inset:0;background:rgba(7,17,31,.45);display:grid;place-items:center;z-index:40;}`,
    `.dialog-card{background:var(--surface-1);padding:1.4rem;border-radius:20px;min-width:min(90vw,360px);box-shadow:0 18px 40px rgba(0,0,0,.16);}`,
    `.actions{display:flex;justify-content:flex-end;gap:.7rem;margin-top:1rem;}`,
    `.primary-btn{background:linear-gradient(135deg,var(--accent),var(--accent-2));color:white;border:none;padding:.7rem 1rem;border-radius:999px;}`,
    `.secondary-btn{border:1px solid var(--border-color);background:var(--surface-1);color:var(--text-primary);padding:.7rem 1rem;border-radius:999px;}`
  ]
})
export class ConfirmationDialogComponent {
  @Input() visible = false;
  @Input() title = 'Confirm action';
  @Input() message = 'Are you sure you want to continue?';
  @Output() confirm = new EventEmitter<void>();
  @Output() cancel = new EventEmitter<void>();
}
