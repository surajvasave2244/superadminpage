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
}

@Injectable({ providedIn: 'root' })
export class SharedDataService {
  // Users BehaviorSubject
  private usersSubject = new BehaviorSubject<User[]>([
    { id: 1, name: 'Admin CSMT', email: 'csmt@admin.com', role: 'Takuka Admin' },
    { id: 2, name: 'Admin Thane', email: 'thane@admin.com', role: 'Takuka Admin' },
    { id: 101, name: 'CSMT School Admin 1', email: 'csmt1@school.com', role: 'School Admin' },
    { id: 201, name: 'Thane School Admin 1', email: 'thane1@school.com', role: 'School Admin' },
  ]);
  users$ = this.usersSubject.asObservable();

  // Schools BehaviorSubject
  private schoolsSubject = new BehaviorSubject<School[]>([
    { id: 1, name: 'Greenwood High School', location: 'CSMT' },
    { id: 2, name: 'St. Xavier School', location: 'CSMT' },
    { id: 3, name: 'Metro English Medium School', location: 'CSMT' },
    { id: 4, name: 'Sunshine Public School', location: 'Thane' },
    { id: 5, name: 'Thane International School', location: 'Thane' },
  ]);
  schools$ = this.schoolsSubject.asObservable();

  // ===== Users Methods =====
  getUsers(): User[] {
    return this.usersSubject.value;
  }

  addUser(user: User) {
    const updated = [...this.usersSubject.value, user];
    this.usersSubject.next(updated);
  }

  updateUser(user: User) {
    const updated = this.usersSubject.value.map(u => u.id === user.id ? user : u);
    this.usersSubject.next(updated);
  }

  deleteUser(id: number) {
    const updated = this.usersSubject.value.filter(u => u.id !== id);
    this.usersSubject.next(updated);
  }

  // ===== Schools Methods =====
  getSchools(): School[] {
    return this.schoolsSubject.value;
  }

  addSchool(school: School) {
    const updated = [...this.schoolsSubject.value, school];
    this.schoolsSubject.next(updated);
  }

  updateSchool(school: School) {
    const updated = this.schoolsSubject.value.map(s => s.id === school.id ? school : s);
    this.schoolsSubject.next(updated);
  }

  deleteSchool(id: number) {
    const updated = this.schoolsSubject.value.filter(s => s.id !== id);
    this.schoolsSubject.next(updated);
  }
}
