import { CommonModule } from '@angular/common';
import { Component, computed, signal } from '@angular/core';
import { Router, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { APP_MENU } from '../../../core/constants/menu';
import { MenuGroup, MenuItem } from '../../../core/models/menu-item.model';
import { AuthService } from '../../../core/services/auth.service';
import { ThemeService } from '../../../core/services/theme.service';

@Component({
  selector: 'app-admin-layout',
  standalone: true,
  imports: [CommonModule, RouterOutlet, RouterLink, RouterLinkActive],
  templateUrl: './admin-layout.component.html',
  styleUrl: './admin-layout.component.scss'
})
export class AdminLayoutComponent {
  readonly menuGroups: MenuGroup[] = APP_MENU;
  readonly isSidebarOpen = signal(true);
  readonly expandedGroups = signal<string[]>(['Dashboard', 'Master', 'Assessment', 'Training', 'Placement', 'Reports', 'Settings']);
  readonly currentRoute = computed(() => this.router.url);

  constructor(
    public theme: ThemeService,
    private readonly auth: AuthService,
    private readonly router: Router
  ) {}

  toggleSidebar(): void {
    this.isSidebarOpen.set(!this.isSidebarOpen());
  }

  toggleGroup(groupLabel: string): void {
    const expanded = this.expandedGroups();
    this.expandedGroups.set(
      expanded.includes(groupLabel) ? expanded.filter((item) => item !== groupLabel) : [...expanded, groupLabel]
    );
  }

  isGroupExpanded(groupLabel: string): boolean {
    return this.expandedGroups().includes(groupLabel);
  }

  isActive(item: MenuItem): boolean {
    const route = item.route ?? '';
    return this.currentRoute() === route || this.currentRoute().startsWith(route);
  }

  toggleFullscreen(): void {
    if (!document.fullscreenElement) {
      void document.documentElement.requestFullscreen();
      return;
    }

    void document.exitFullscreen();
  }

  logout(): void {
    this.auth.logout();
  }

  getProfileName(): string {
    return this.auth.getCurrentUser()?.fullName ?? 'Alice Kumar';
  }

  getRoleLabel(): string {
    return this.auth.getCurrentUser()?.role ?? 'Admin';
  }

  getInitials(): string {
    return this.getProfileName().split(' ').map((name) => name[0]).join('').slice(0, 2);
  }
}
