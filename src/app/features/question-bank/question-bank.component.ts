import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-question-bank',
  standalone: true,
  imports: [RouterOutlet],
  template: `<section class="question-bank-shell"><router-outlet></router-outlet></section>`,
  styles: [`.question-bank-shell{display:block;}`]
})
export class QuestionBankComponent {}
