import { computed, Injectable, signal } from '@angular/core';
import { Router } from '@angular/router';
import { Role } from '../enums/role.enum';
import { User } from '../models/user.model';
import { SessionService } from './session.service';
import { TokenStorageService } from './token-storage.service';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly authenticatedSignal = signal(false);
  readonly isAuthenticated = computed(() => this.authenticatedSignal());

  constructor(
    private readonly tokenStorage: TokenStorageService,
    private readonly sessionService: SessionService,
    private readonly router: Router
  ) {
    this.authenticatedSignal.set(this.hasSession());
  }

  login(username: string, password: string): boolean {
    const normalized = username.trim().toLowerCase();

    if (normalized === 'admin' && password === 'admin123') {
      const user: User = {
        id: 'ADM-001',
        fullName: 'Alice Kumar',
        email: 'alice.kumar@gti.edu',
        username: 'admin',
        role: Role.Admin,
        department: 'Administration',
        avatar: 'AK'
      };

      this.tokenStorage.setToken('demo-jwt-token');
      this.sessionService.setCurrentUser(user);
      this.authenticatedSignal.set(true);
      return true;
    }

    this.logout(false);
    return false;
  }

  logout(redirectToLogin = true): void {
    this.tokenStorage.clearToken();
    this.sessionService.clearSession();
    this.authenticatedSignal.set(false);

    if (redirectToLogin) {
      this.router.navigateByUrl('/login');
    }
  }

  getCurrentUser(): User | null {
    return this.sessionService.getCurrentUser();
  }

  private hasSession(): boolean {
    return Boolean(this.tokenStorage.getToken() && this.sessionService.getCurrentUser());
  }
}
