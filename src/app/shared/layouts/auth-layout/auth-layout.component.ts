import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-auth-layout',
  standalone: true,
  imports: [RouterOutlet],
  template: `<main class="auth-shell"><router-outlet></router-outlet></main>`,
  styles: [`.auth-shell{min-height:100vh;display:grid;place-items:center;background:radial-gradient(circle at top left, rgba(255,255,255,.2), transparent 30%), linear-gradient(135deg, #0f172a 0%, #3767ff 60%, #11b8c7 100%);padding:2rem;}`]
})
export class AuthLayoutComponent {}
