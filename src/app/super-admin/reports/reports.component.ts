import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms'; // for filters/search
import { NgChartsModule } from 'ng2-charts'; // if you want charts (optional)

@Component({
  selector: 'app-reports',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './reports.component.html',
  styleUrls: ['./reports.component.css']
})
export class ReportsComponent {
  // Report filters
  selectedReport: string = 'students';

  // Example summary data
  summary = {
    totalSchools: 50,
    totalStudents: 2450,
    totalTeachers: 320,
    totalDistricts: 12
  };

  // Example report data
  reportData = [
    { name: 'Pune', schools: 12, students: 850, teachers: 90 },
    { name: 'Mumbai', schools: 15, students: 1050, teachers: 120 },
    { name: 'Nagpur', schools: 10, students: 550, teachers: 60 },
    { name: 'Nashik', schools: 13, students: 700, teachers: 50 }
  ];

  get filteredData() {
    switch (this.selectedReport) {
      case 'schools': return this.reportData.map(r => ({ name: r.name, value: r.schools }));
      case 'teachers': return this.reportData.map(r => ({ name: r.name, value: r.teachers }));
      default: return this.reportData.map(r => ({ name: r.name, value: r.students }));
    }
  }

  onReportChange(reportType: string) {
    this.selectedReport = reportType;
  }
}
