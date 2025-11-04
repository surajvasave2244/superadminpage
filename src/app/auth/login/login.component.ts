import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent {
  username = '';
  password = '';
  loginError = '';

  constructor(private router: Router) {}

  onLogin() {
    this.loginError = '';
    if (this.username.trim() === '' || this.password.trim() === '') {
      this.loginError = 'Please fill in all fields.';
      return;
    }
    if (this.username === 'admin' && this.password === 'admin123') {
      // Save login state
      localStorage.setItem('isLoggedIn', 'true');
      this.router.navigate(['/dashboard']);
    } else {
      this.loginError = 'Invalid username or password!';
    }
  }
}
