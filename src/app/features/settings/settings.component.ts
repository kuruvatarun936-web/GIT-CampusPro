import { Component } from '@angular/core';

@Component({
  selector: 'app-settings',
  standalone: true,
  template: `<section class="page-card"><h2>Settings</h2><p>Platform preferences, workflows, and system configuration.</p></section>`,
  styles: [`.page-card{background:var(--surface-1);padding:1.5rem;border-radius:20px;border:1px solid var(--border-color);}`]
})
export class SettingsComponent {}
