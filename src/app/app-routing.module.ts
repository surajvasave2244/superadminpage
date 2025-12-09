import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { LoginComponent } from './auth/login/login.component';

const routes: Routes = [
  { path: 'login', component: LoginComponent },
  {
    path: 'super-admin',
    loadChildren: () =>
      import('./super-admin/super-admin.module').then(m => m.SuperAdminModule)
  },
  { path: '', redirectTo: 'super-admin', pathMatch: 'full' },
  { path: '**', redirectTo: 'super-admin' }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule {}
