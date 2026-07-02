import { Component } from '@angular/core';

@Component({
  selector: 'app-placements',
  standalone: true,
  template: `<section class="page-card"><h2>Placements</h2><p>Employer engagement, internship pipelines, and placement outcomes.</p></section>`,
  styles: [`.page-card{background:var(--surface-1);padding:1.5rem;border-radius:20px;border:1px solid var(--border-color);}`]
})
export class PlacementsComponent {}
