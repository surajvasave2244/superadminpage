import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { SuperAdminRoutingModule } from './super-admin-routing.module';
import { ReportsComponent } from './reports/reports.component';
import { DashboardComponent } from './dashboard/dashboard.component';
import { DashboardHomeComponent } from './dashboard/dashboard-home.component';
import { UsersComponent } from './users/users.component';
import { SchoolsComponent } from './schools/schools.component';
import { StudentsComponent } from './students/students.component';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    SuperAdminRoutingModule,
    DashboardComponent,
    DashboardHomeComponent,
    UsersComponent,
    SchoolsComponent,
    StudentsComponent,
    ReportsComponent
  ]
})
export class SuperAdminModule {}
