import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms'; // ✅ Add this

@Component({
  selector: 'app-audit-logs',
  standalone: true,
  imports: [CommonModule, FormsModule], // ✅ Include FormsModule here
  templateUrl: './audit-logs.component.html',
  styleUrls: ['./audit-logs.component.css']
})
export class AuditLogsComponent {
  searchTerm: string = '';

  auditLogs = [
    { date: '2025-11-12 10:32 AM', user: 'Admin', action: 'Created new district: Pune' },
    { date: '2025-11-11 04:12 PM', user: 'Admin', action: 'Updated teacher profile: John Doe' },
    { date: '2025-11-10 08:45 AM', user: 'Super Admin', action: 'Deleted student record: Ravi Kumar' },
    { date: '2025-11-09 06:20 PM', user: 'Admin', action: 'Added new taluka: Nashik East' }
  ];

  get filteredLogs() {
    return this.auditLogs.filter(log =>
      log.action.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
      log.user.toLowerCase().includes(this.searchTerm.toLowerCase())
    );
  }

  clearLogs() {
    if (confirm('Are you sure you want to clear all audit logs?')) {
      this.auditLogs = [];
    }
  }
}
