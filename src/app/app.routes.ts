import { Routes } from '@angular/router';
import { LoginComponent } from './auth/login/login.component';

export const routes: Routes = [
  // Login route
  { path: 'login', component: LoginComponent },

  // Lazy load SuperAdmin module for dashboard routes
  {
    path: 'dashboard',
    loadChildren: () =>
      import('./super-admin/super-admin.module').then(m => m.SuperAdminModule),
  },

  // Default route → go to login
  { path: '', redirectTo: 'login', pathMatch: 'full' },

  // Fallback for unknown routes
  { path: '**', redirectTo: 'login' },
];
