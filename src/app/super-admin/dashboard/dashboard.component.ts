import { Component } from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [RouterModule, CommonModule],
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css']
})
export class DashboardComponent {
  profileDropdownOpen = false;
  notificationsOpen = false;

  notifications: string[] = [
    'User John added a report',
    'School ABC updated its profile',
    'New feedback submitted'
  ];

  constructor(private router: Router) {}

  /** ✅ Safe navigation (prevents infinite redirects) */
  navigateTo(route: string) {
    const currentUrl = this.router.url;

    // Avoid unnecessary reloads or same-route navigation
    const targetUrl = route ? `/dashboard/${route}` : '/dashboard';
    if (currentUrl === targetUrl) return;

    this.router.navigate([targetUrl]);
  }

  logout() {
    this.router.navigate(['/login']);
  }

  toggleProfileDropdown() {
    this.profileDropdownOpen = !this.profileDropdownOpen;
    if (this.notificationsOpen) this.notificationsOpen = false;
  }

  toggleNotifications() {
    this.notificationsOpen = !this.notificationsOpen;
    if (this.profileDropdownOpen) this.profileDropdownOpen = false;
  }

  /** ✅ Checks if a route is active for sidebar highlight */
  isActive(route: string): boolean {
    return (
      this.router.url === `/dashboard/${route}` ||
      (route === '' && this.router.url === '/dashboard')
    );
  }
}
