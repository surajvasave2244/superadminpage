import { Component, OnInit, AfterViewInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import Chart from 'chart.js/auto';
import { SharedDataService, User, School, Report } from '../../services/shared-data.service';
import { timeInterval } from 'rxjs';

type UserRole = 'Takuka Admin' | 'School Admin' | 'Other';

interface Student {
  id: number;
  name: string;
  school: string;
  grade: string;
}

@Component({
  selector: 'app-dashboard-home',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './dashboard-home.component.html',
  styleUrls: ['./dashboard-home.component.css']
})
export class DashboardHomeComponent implements OnInit, AfterViewInit {
  // === Dashboard Stats ===
  stats = [
    { title: 'Users', count: 0, color: '#007BFF', icon: 'fa-users' },
    { title: 'Schools', count: 0, color: '#FFC107', icon: 'fa-university' },
    { title: 'Students', count: 0, color: '#28A745', icon: 'fa-graduation-cap' },
    { title: 'Reports', count: 0, color: '#DC3545', icon: 'fa-file-text' }
  ];

  // === Calendar Data ===
  events: { [key: string]: string } = { '25-12': 'Christmas', '1-1': 'New Year' };
  today = new Date();
  currentMonth = this.today.getMonth();
  currentYear = this.today.getFullYear();
  monthNames = [
    'January','February','March','April','May','June',
    'July','August','September','October','November','December'
  ];
  daysOfWeek = ['Sun','Mon','Tue','Wed','Thu','Fri','Sat'];
  calendarDays: Array<{ date: number; month: number; year: number }> = [];

  // === Popup & Forms ===
  activePopup: 'user' | 'school' | 'student' | 'report' | null = null;
  userForm = { name: '', email: '', role: '' as UserRole | '' };
  schoolForm = { name: '', location: '', principal: '' };
  studentForm = { name: '', school: '', grade: '' };
  reportForm = { title: '', description: '', date: '' };

  // === Data Lists ===
  recentActivities: Array<{ user: string; action: string; time: string }> = [];
  feedbacks: Array<{ user: string; comment: string }> = [];
  students: Student[] = [];

  // === Chatbot ===
  chatbotOpen = false;
  userInput = '';
  botTyping = false;
  messages: Array<{ sender: 'user' | 'bot'; text: string }> = [];

  constructor(private sharedData: SharedDataService) {}

  ngOnInit() {
    this.generateCalendar(this.currentYear, this.currentMonth);

    // Initialize counts
    this.stats[0].count = this.sharedData.getUsers().length;
    this.stats[1].count = this.sharedData.getSchools().length;
    this.stats[2].count = this.students.length;
    this.stats[3].count = this.sharedData.getReports().length;

    // Feedback samples
    this.feedbacks = [
      { user: 'Teacher1', comment: 'Need more lab resources' },
      { user: 'Admin2', comment: 'Need new textbooks for grade 10' }
    ];
  }

  ngAfterViewInit() {
    this.renderCharts();
  }

  // === Calendar Logic ===
  generateCalendar(year: number, month: number) {
    this.calendarDays = [];
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const startDay = firstDay.getDay();
    const daysInMonth = lastDay.getDate();
    const prevMonthLastDay = new Date(year, month, 0).getDate();

    for (let i = startDay - 1; i >= 0; i--) {
      this.calendarDays.push({
        date: prevMonthLastDay - i,
        month: month === 0 ? 11 : month - 1,
        year: month === 0 ? year - 1 : year
      });
    }
    for (let i = 1; i <= daysInMonth; i++)
      this.calendarDays.push({ date: i, month, year });
    const remaining = 42 - this.calendarDays.length;
    for (let i = 1; i <= remaining; i++) {
      this.calendarDays.push({
        date: i,
        month: month === 11 ? 0 : month + 1,
        year: month === 11 ? year + 1 : year
      });
    }
  }

  isCurrentMonth(day: { month: number }) { return day.month === this.currentMonth; }
  isToday(day: { date: number; month: number; year: number }) {
    const today = new Date();
    return day.date === today.getDate() && day.month === today.getMonth() && day.year === today.getFullYear();
  }
  isEventDay(day: { date: number; month: number }) { return !!this.events[`${day.date}-${day.month + 1}`]; }
  getEventName(day: { date: number; month: number }) { return this.events[`${day.date}-${day.month + 1}`] || ''; }
  prevMonth() { this.currentMonth === 0 ? (this.currentMonth = 11, this.currentYear--) : this.currentMonth--; this.generateCalendar(this.currentYear, this.currentMonth); }
  nextMonth() { this.currentMonth === 11 ? (this.currentMonth = 0, this.currentYear++) : this.currentMonth++; this.generateCalendar(this.currentYear, this.currentMonth); }

  // === Popup Handling ===
  openPopup(type: 'user' | 'school' | 'student' | 'report') { this.activePopup = type; }
  closePopup() { this.activePopup = null; }

  // === Form Submission ===
  submitForm() {
    if (this.activePopup === 'user') {
      const newUser: User = { id: Date.now(), name: this.userForm.name, email: this.userForm.email, role: this.userForm.role as UserRole };
      this.sharedData.addUser(newUser);
      this.stats[0].count++;
      this.recentActivities.unshift({ user: newUser.name, action: 'added new user', time: 'Just now' });
      this.userForm = { name: '', email: '', role: '' };
    } 
    else if (this.activePopup === 'school') {
      const newSchool: School = { id: Date.now(), name: this.schoolForm.name, location: this.schoolForm.location, principal: this.schoolForm.principal };
      this.sharedData.addSchool(newSchool);
      this.stats[1].count++;
      this.recentActivities.unshift({ user: 'System', action: `added new school ${newSchool.name}`, time: 'Just now' });
      this.schoolForm = { name: '', location: '', principal: '' };
    }
    else if (this.activePopup === 'student') {
      const newStudent: Student = { id: Date.now(), name: this.studentForm.name, school: this.studentForm.school, grade: this.studentForm.grade };
      this.students.push(newStudent);
      this.stats[2].count++;
      this.recentActivities.unshift({ user: 'System', action: `added new student ${newStudent.name}`, time: 'Just now' });
      this.studentForm = { name: '', school: '', grade: '' };
    }
    else if (this.activePopup === 'report') {
      const newReport: Report = { id: Date.now(), title: this.reportForm.title, description: this.reportForm.description, date: this.reportForm.date };
      this.sharedData.addReport(newReport);
      this.stats[3].count++;
      this.recentActivities.unshift({ user: 'System', action: `added new report ${newReport.title}`, time: 'Just now' });
      this.reportForm = { title: '', description: '', date: '' };
    }
    this.closePopup();
  }

  // === Chatbot Functions ===
  toggleChatbot() { this.chatbotOpen = !this.chatbotOpen; }

  sendMessage() {
    const input = this.userInput.trim();
    if (!input) return;

    this.messages.push({ sender: 'user', text: input });
    this.userInput = '';
    this.botTyping = true;

    this.scrollToBottom();

    setTimeout(() => {
      const reply = this.getBotReply(input.toLowerCase());
      this.messages.push({ sender: 'bot', text: reply });
      this.botTyping = false;
      this.scrollToBottom();
    }, 800);
  }

  scrollToBottom() {
    setTimeout(() => {
      const chatBody = document.querySelector('.messages');
      if (chatBody) chatBody.scrollTop = chatBody.scrollHeight;
    }, 50);
  }

  getBotReply(input: string): string {
    if (['hello','hi','hey','good morning','good afternoon','good evening','good night'].some(g => input.includes(g))) 
      return this.getGreetingReply(input);

    if (input.includes('student')) return '🎓 Manage students in the Students section — add, edit, delete, or import via Excel.';
    if (input.includes('teacher')) return '👩‍🏫 Manage teachers and assign subjects under Teachers.';
    if (input.includes('school') || input.includes('branch')) return '🏫 Manage schools and branches in the Schools section.';
    if (input.includes('report')) return '📊 View or add reports and analytics under Reports.';
    if (input.includes('attendance')) return '🗓️ Attendance reports are under Reports → Attendance.';
    if (input.includes('fee')) return '💰 Track and manage fees under Finance.';
    if (input.includes('role') || input.includes('user')) return '👥 Manage users and roles securely in User Management.';
    if (input.includes('notification')) return '🔔 Send notifications to students or teachers.';
    if (input.includes('document') || input.includes('certificate')) return '📎 Upload/download certificates and documents from Documents.';
    if (input.includes('timetable') || input.includes('schedule')) return '🕒 View timetables and schedules in Calendar.';
    if (input.includes('eco') || input.includes('tip')) return this.getEcoTip();
    if (input.includes('help')) return '💡 Try asking about “students”, “reports”, “teachers”, or “attendance”.';
    if (input.includes('clear')) { this.clearChat(); return '♻️ Chat cleared for a fresh start!'; }

    return '🌱 Sorry, I didn’t understand that. Try asking about “students”, “teachers”, “reports”, or “attendance”.';
  }

  getGreetingReply(input: string): string {
    const hour = new Date().getHours();
   
    if (input.includes('good morning')) return '☀️ Good morning! Ready to make today productive? 🌿';
    if (input.includes('good afternoon')) return '🌞 Good afternoon! Don’t forget to hydrate 💧';
    if (input.includes('good evening')) return '🌇 Good evening! How was your day?';
    if (input.includes('good night')) return '🌙 Good night! Rest well and recharge 🌿';
    if (['hi','hello','hey'].some(h => input.includes(h))) {
      if (hour < 12) return '☀️ Good morning! I’m EduBot, your eco-friendly assistant.';
      else if (hour < 18) return '🌞 Good afternoon! How can I assist today?';
      else return '🌇 Good evening! Need help with reports or students?';
    }
    return '🌿 Hello! I’m EduBot, your eco-friendly assistant.';
  }

  getEcoTip(): string {
    const tips = [
      '🌳 Save paper! Use digital reports instead of printouts.',
      '💧 Conserve water — small drops make a big difference.',
      '🔋 Turn off devices when not in use to save energy.',
      '♻️ Recycle old notebooks and reuse single-sided papers.',
      '🌞 Use natural light in classrooms whenever possible.'
    ];
    return tips[Math.floor(Math.random() * tips.length)];
  }

  clearChat() {
    this.messages = [];
    this.scrollToBottom();
  }

  // === Chart Rendering ===
  renderCharts() {
    const userRoleCtx = (document.getElementById('userRoleChart') as HTMLCanvasElement)?.getContext('2d');
    if (userRoleCtx) {
      new Chart(userRoleCtx, {
        type: 'pie',
        data: {
          labels: ['Admins', 'School Admins', 'Teachers', 'Students'],
          datasets: [{
            data: [5, 10, 30, 120],
            backgroundColor: ['#007BFF', '#FFC107', '#28A745', '#DC3545']
          }]
        }
      });
    }

    const performanceCtx = (document.getElementById('performanceChart') as HTMLCanvasElement)?.getContext('2d');
    if (performanceCtx) {
      new Chart(performanceCtx, {
        type: 'line',
        data: {
          labels: ['Week 1', 'Week 2', 'Week 3', 'Week 4'],
          datasets: [{
            label: 'Attendance %',
            data: [92, 88, 95, 90],
            borderColor: '#007BFF',
            backgroundColor: 'rgba(0,123,255,0.2)',
            fill: true
          }]
        }
      });
    }
  }
}
