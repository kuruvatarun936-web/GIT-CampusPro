import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-assessments',
  standalone: true,
  imports: [RouterOutlet],
  template: `<section class="assessment-shell"><router-outlet></router-outlet></section>`,
  styles: [`.assessment-shell{display:block;}`]
})
export class AssessmentsComponent {}
