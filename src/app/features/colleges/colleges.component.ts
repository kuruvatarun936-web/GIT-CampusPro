import { Component } from '@angular/core';

@Component({
  selector: 'app-colleges',
  standalone: true,
  template: `<section class="page-card"><h2>Colleges</h2><p>Institution onboarding and governance workspace.</p></section>`,
  styles: [`.page-card{background:var(--surface-1);padding:1.5rem;border-radius:20px;border:1px solid var(--border-color);}`]
})
export class CollegesComponent {}
