import { Component } from '@angular/core';

@Component({
  selector: 'app-scholarships',
  standalone: true,
  template: `<section class="page-card"><h2>Scholarships</h2><p>Award lifecycle, eligibility, and disbursement controls.</p></section>`,
  styles: [`.page-card{background:var(--surface-1);padding:1.5rem;border-radius:20px;border:1px solid var(--border-color);}`]
})
export class ScholarshipsComponent {}
