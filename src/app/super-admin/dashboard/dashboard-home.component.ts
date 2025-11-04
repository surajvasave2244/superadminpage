import { Component, AfterViewInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import Chart from 'chart.js/auto';
import { SharedDataService } from '../../services/shared-data.service';


@Component({
  selector: 'app-dashboard-home',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './dashboard-home.component.html',
  styleUrls: ['./dashboard-home.component.css']
})
export class DashboardHomeComponent implements AfterViewInit {
  constructor(private sharedData: SharedDataService) {}

  stats = [
    { title: 'Users', count: 57, color: '#007BFF', icon: 'fa-users' },
    { title: 'Schools', count: 10, color: '#FFC107', icon: 'fa-university' },
    { title: 'Students', count: 120, color: '#28A745', icon: 'fa-graduation-cap' },
    { title: 'Reports', count: 7, color: '#DC3545', icon: 'fa-file-text' }
  ];

  events: { [key: string]: string } = { '25-12': 'Christmas', '1-1': 'New Year' };
  today = new Date();
  currentMonth = this.today.getMonth();
  currentYear = this.today.getFullYear();
  monthNames = ['January','February','March','April','May','June','July','August','September','October','November','December'];
  daysOfWeek = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  calendarDays: Array<{ date: number; month: number; year: number }> = [];

  recentActivities = [
    { user: 'Admin1', action: 'added new user', time: '2h ago' },
    { user: 'Admin2', action: 'approved report', time: '4h ago' },
    { user: 'SchoolAdmin', action: 'updated student record', time: '6h ago' }
  ];

  feedbacks = [
    { user: 'Teacher1', comment: 'Request more lab resources' },
    { user: 'Admin2', comment: 'Need new textbooks for grade 10' }
  ];

  activePopup: 'user' | 'school' | 'report' | null = null;

  userForm = { name: '', email: '', role: '' };
  schoolForm = { name: '', location: '', principal: '' };
  reportForm = { title: '', description: '', date: '' };

  ngOnInit() {
    this.generateCalendar(this.currentYear, this.currentMonth);
  }

  ngAfterViewInit() {
    this.renderCharts();
  }

  // ------------------- CALENDAR -------------------
  generateCalendar(year: number, month: number) {
    this.calendarDays = [];
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const startDayOfWeek = firstDay.getDay();
    const daysInMonth = lastDay.getDate();
    const prevMonthLastDay = new Date(year, month, 0).getDate();

    for (let i = startDayOfWeek - 1; i >= 0; i--) {
      this.calendarDays.push({
        date: prevMonthLastDay - i,
        month: month === 0 ? 11 : month - 1,
        year: month === 0 ? year - 1 : year
      });
    }

    for (let i = 1; i <= daysInMonth; i++) {
      this.calendarDays.push({ date: i, month, year });
    }

    const remaining = 42 - this.calendarDays.length;
    for (let i = 1; i <= remaining; i++) {
      this.calendarDays.push({
        date: i,
        month: month === 11 ? 0 : month + 1,
        year: month === 11 ? year + 1 : year
      });
    }
  }

  isCurrentMonth(day: { month: number }): boolean {
    return day.month === this.currentMonth;
  }

  isToday(day: { date: number; month: number; year: number }): boolean {
    const today = new Date();
    return (
      day.date === today.getDate() &&
      day.month === today.getMonth() &&
      day.year === today.getFullYear()
    );
  }

  isEventDay(day: { date: number; month: number }): boolean {
    const key = `${day.date}-${day.month + 1}`;
    return !!this.events[key];
  }

  getEventName(day: { date: number; month: number }): string {
    const key = `${day.date}-${day.month + 1}`;
    return this.events[key] || '';
  }

  prevMonth() {
    if (this.currentMonth === 0) {
      this.currentMonth = 11;
      this.currentYear--;
    } else {
      this.currentMonth--;
    }
    this.generateCalendar(this.currentYear, this.currentMonth);
  }

  nextMonth() {
    if (this.currentMonth === 11) {
      this.currentMonth = 0;
      this.currentYear++;
    } else {
      this.currentMonth++;
    }
    this.generateCalendar(this.currentYear, this.currentMonth);
  }

  // ------------------- CHARTS -------------------
  renderCharts() {
    const userRoleCtx = (document.getElementById('userRoleChart') as HTMLCanvasElement)?.getContext('2d');
    if (userRoleCtx) {
      new Chart(userRoleCtx, {
        type: 'pie',
        data: {
          labels: ['Admins', 'School Admins', 'Teachers', 'Students'],
          datasets: [
            {
              data: [5, 10, 30, 120],
              backgroundColor: ['#007BFF', '#FFC107', '#28A745', '#DC3545']
            }
          ]
        }
      });
    }

    const performanceCtx = (document.getElementById('performanceChart') as HTMLCanvasElement)?.getContext('2d');
    if (performanceCtx) {
      new Chart(performanceCtx, {
        type: 'line',
        data: {
          labels: ['Week 1', 'Week 2', 'Week 3', 'Week 4'],
          datasets: [
            {
              label: 'Attendance %',
              data: [92, 88, 95, 90],
              borderColor: '#007BFF',
              backgroundColor: 'rgba(0, 123, 255, 0.2)',
              fill: true
            }
          ]
        }
      });
    }
  }

  // ------------------- POPUP -------------------
  openPopup(type: 'user' | 'school' | 'report') {
    this.activePopup = type;
  }

  closePopup() {
    this.activePopup = null;
  }

  submitForm() {
    if (this.activePopup === 'user') {
      const newUser = {
        id: Date.now(),
        name: this.userForm.name,
        email: this.userForm.email,
        role: this.userForm.role as 'Takuka Admin' | 'School Admin' | 'Other'
      };
      this.sharedData.addUser(newUser);
      this.recentActivities.unshift({
        user: this.userForm.name,
        action: 'added new user',
        time: 'Just now'
      });
      this.userForm = { name: '', email: '', role: '' };
    }
    // school/report logic can be added similarly

    this.closePopup();
  }
}
