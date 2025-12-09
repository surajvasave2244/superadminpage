import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-settings',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './settings.component.html',
  styleUrls: ['./settings.component.css']
})
export class SettingsComponent {
  adminName = 'Super Admin';
  email = 'admin@schoolportal.com';
  theme = 'light';

  notifications = {
    email: true,
    sms: false,
    system: true
  };

  saveSettings() {
    alert('✅ Settings saved successfully!');
    console.log({
      adminName: this.adminName,
      email: this.email,
      theme: this.theme,
      notifications: this.notifications
    });
  }

  resetSettings() {
    if (confirm('Reset settings to default?')) {
      this.adminName = 'Super Admin';
      this.email = 'admin@schoolportal.com';
      this.theme = 'light';
      this.notifications = { email: true, sms: false, system: true };
    }
  }
}
