import { Component } from '@angular/core';

@Component({
  selector: 'app-reports',
  standalone: true,
  template: `<section class="page-card"><h2>Reports</h2><p>Executive insights and operational reporting.</p></section>`,
  styles: [`.page-card{background:var(--surface-1);padding:1.5rem;border-radius:20px;border:1px solid var(--border-color);}`]
})
export class ReportsComponent {}
