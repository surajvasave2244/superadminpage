import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

interface User {
  id: number;
  name: string;
  email: string;
  role: 'Takuka Admin' | 'School Admin' | 'Other';
}

@Component({
  selector: 'app-users',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './users.component.html',
  styleUrls: ['./users.component.css'],
})
export class UsersComponent {
  users: User[] = [
    { id: 1, name: 'Admin CSMT', email: 'csmt@admin.com', role: 'Takuka Admin' },
    { id: 2, name: 'Admin Thane', email: 'thane@admin.com', role: 'Takuka Admin' },
    { id: 101, name: 'CSMT School Admin 1', email: 'csmt1@school.com', role: 'School Admin' },
    { id: 201, name: 'Thane School Admin 1', email: 'thane1@school.com', role: 'School Admin' },
  ];

  newUser: Partial<User> = { name: '', email: '', role: undefined };
  editUserId: number | null = null;
  searchTerm: string = '';
  showUserForm: boolean = false;

  get filteredUsers(): User[] {
    if (!this.searchTerm.trim()) return this.users;
    const term = this.searchTerm.toLowerCase();
    return this.users.filter(user =>
      user.name.toLowerCase().includes(term) ||
      user.email.toLowerCase().includes(term) ||
      user.role.toLowerCase().includes(term)
    );
  }

  getRoleClass(role?: string): string {
    return role ? role.toLowerCase().replace(' ', '-') : '';
  }

  openUserForm(user?: User) {
    if (user) {
      this.editUserId = user.id;
      this.newUser = { ...user };
    } else {
      this.resetForm();
    }
    this.showUserForm = true;
    this.disableBodyScroll(true);
  }

  closeUserForm() {
    this.resetForm();
    this.showUserForm = false;
    this.disableBodyScroll(false);
  }

  addUser() {
    if (this.isValidUser()) {
      const newId = this.users.length ? Math.max(...this.users.map(u => u.id)) + 1 : 1;
      this.users.push({
        id: newId,
        name: this.newUser.name!.trim(),
        email: this.newUser.email!.trim(),
        role: this.newUser.role!,
      });
      this.closeUserForm();
    } else {
      alert('Please enter valid name, email, and select a role.');
    }
  }

  updateUser() {
    if (this.isValidUser() && this.editUserId !== null) {
      const index = this.users.findIndex(u => u.id === this.editUserId);
      if (index !== -1) {
        this.users[index] = {
          id: this.editUserId,
          name: this.newUser.name!.trim(),
          email: this.newUser.email!.trim(),
          role: this.newUser.role!,
        };
      }
      this.closeUserForm();
    } else {
      alert('Please enter valid name, email, and select a role.');
    }
  }

  deleteUser(id: number) {
    if (confirm('Are you sure you want to delete this user?')) {
      this.users = this.users.filter(user => user.id !== id);
    }
  }

  private resetForm() {
    this.newUser = { name: '', email: '', role: undefined };
    this.editUserId = null;
  }

  private isValidUser(): boolean {
    return !!(
      this.newUser.name?.trim() &&
      this.newUser.email?.trim() &&
      this.newUser.role
    );
  }

  private disableBodyScroll(disable: boolean) {
    if (disable) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
  }
}
