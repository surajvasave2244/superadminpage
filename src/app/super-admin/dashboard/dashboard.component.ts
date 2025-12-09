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
  // Dropdowns
  profileDropdownOpen = false;
  notificationsOpen = false;

  // Theme
  isDarkTheme = false;

  // Notifications data
  notifications: string[] = [
    'User John added a report',
    'School ABC updated its profile',
    'New feedback submitted'
  ];

  // Show inline profile section
  showProfileSection = false;

  constructor(private router: Router) {}

  // Navigate to a route
  navigateTo(route: string) {
    const target = route ? `/super-admin/${route}` : '/super-admin/dashboard';
    if (this.router.url !== target) {
      this.showProfileSection = false; // Hide profile if navigating
      this.router.navigateByUrl(target);
    }
  }

  // Logout
  logout() {
    localStorage.removeItem('authToken');
    this.router.navigate(['/login']);
  }

  // Toggle profile dropdown
  toggleProfileDropdown() {
    this.profileDropdownOpen = !this.profileDropdownOpen;
    if (this.notificationsOpen) this.notificationsOpen = false;
  }

  // Toggle notifications dropdown
  toggleNotifications() {
    this.notificationsOpen = !this.notificationsOpen;
    if (this.profileDropdownOpen) this.profileDropdownOpen = false;
  }

  // Navigate to inline profile section
  viewProfile() {
    this.profileDropdownOpen = false;
    this.showProfileSection = true;
  }

  // Check active route for sidebar highlighting
  isActive(route: string): boolean {
    const url = this.router.url;
    if (!route) return url === '/super-admin' || url === '/super-admin/dashboard';
    return url.startsWith(`/super-admin/${route}`);
  }

  // Toggle Light/Dark theme
  toggleTheme() {
    this.isDarkTheme = !this.isDarkTheme;
    if (this.isDarkTheme) {
      document.body.classList.add('dark-theme');
    } else {
      document.body.classList.remove('dark-theme');
    }
  }

  // Handle clicks outside dropdowns
  onClickOutside(event: Event) {
    const target = event.target as HTMLElement;
    if (!target.closest('.profile-wrapper') && this.profileDropdownOpen) {
      this.profileDropdownOpen = false;
    }
    if (!target.closest('.notification-wrapper') && this.notificationsOpen) {
      this.notificationsOpen = false;
    }
  }
}
