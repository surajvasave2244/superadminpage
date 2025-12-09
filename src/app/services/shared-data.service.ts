import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

export interface User {
  id: number;
  name: string;
  email: string;
  role: 'Takuka Admin' | 'School Admin' | 'Other';
}

export interface School {
  id: number;
  name: string;
  location: string;
  principal?: string;
}

export interface Report {
  id: number;
  title: string;
  description: string;
  date: string;
}

@Injectable({ providedIn: 'root' })
export class SharedDataService {
  private usersSubject = new BehaviorSubject<User[]>([]);
  users$ = this.usersSubject.asObservable();

  private schoolsSubject = new BehaviorSubject<School[]>([]);
  schools$ = this.schoolsSubject.asObservable();

  private reportsSubject = new BehaviorSubject<Report[]>([]);
  reports$ = this.reportsSubject.asObservable();

  getUsers(): User[] {
    return this.usersSubject.value;
  }
  addUser(user: User) {
    this.usersSubject.next([...this.usersSubject.value, user]);
  }
  updateUser(user: User) {
    this.usersSubject.next(this.usersSubject.value.map(u => u.id === user.id ? user : u));
  }
  deleteUser(id: number) {
    this.usersSubject.next(this.usersSubject.value.filter(u => u.id !== id));
  }

  getSchools(): School[] {
    return this.schoolsSubject.value;
  }
  addSchool(school: School) {
    this.schoolsSubject.next([...this.schoolsSubject.value, school]);
  }
  updateSchool(school: School) {
    this.schoolsSubject.next(this.schoolsSubject.value.map(s => s.id === school.id ? school : s));
  }
  deleteSchool(id: number) {
    this.schoolsSubject.next(this.schoolsSubject.value.filter(s => s.id !== id));
  }

  getReports(): Report[] {
    return this.reportsSubject.value;
  }
  addReport(report: Report) {
    this.reportsSubject.next([...this.reportsSubject.value, report]);
  }
  updateReport(report: Report) {
    this.reportsSubject.next(this.reportsSubject.value.map(r => r.id === report.id ? report : r));
  }
  deleteReport(id: number) {
    this.reportsSubject.next(this.reportsSubject.value.filter(r => r.id !== id));
  }
}
