import { Injectable, signal } from '@angular/core';
import { User } from '../models/user.model';

@Injectable({ providedIn: 'root' })
export class SessionService {
  private readonly currentUserSignal = signal<User | null>(this.readUser());
  readonly currentUser = this.currentUserSignal.asReadonly();

  setCurrentUser(user: User): void {
    if (typeof window !== 'undefined') {
      window.localStorage.setItem('gti_current_user', JSON.stringify(user));
    }

    this.currentUserSignal.set(user);
  }

  getCurrentUser(): User | null {
    return this.currentUserSignal();
  }

  clearSession(): void {
    if (typeof window !== 'undefined') {
      window.localStorage.removeItem('gti_current_user');
    }

    this.currentUserSignal.set(null);
  }

  private readUser(): User | null {
    if (typeof window === 'undefined') {
      return null;
    }

    const raw = window.localStorage.getItem('gti_current_user');
    return raw ? (JSON.parse(raw) as User) : null;
  }
}
