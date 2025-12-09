import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SuperAdminRoutingModule } from './super-admin-routing.module';
import { DashboardComponent } from './dashboard/dashboard.component';
import { DashboardHomeComponent } from './dashboard/dashboard-home.component';
import { UsersComponent } from './users/users.component';
import { SchoolsComponent } from './schools/schools.component';
import { StudentsComponent } from './students/students.component';
import { ReportsComponent } from './reports/reports.component';
import { DistrictsComponent } from './districts/districts.component';
import { TalukasComponent } from './talukas/talukas.component';
import { TeachersComponent } from './teachers/teachers.component';
import { SettingsComponent } from './settings/settings.component';
import { AuditLogsComponent } from './audit-logs/audit-logs.component';

@NgModule({
  imports: [
    CommonModule,
    SuperAdminRoutingModule,
    DashboardComponent,
    DashboardHomeComponent,
    UsersComponent,
    SchoolsComponent,
    StudentsComponent,
    ReportsComponent,
    DistrictsComponent,
    TalukasComponent,
    TeachersComponent,
    SettingsComponent,
    AuditLogsComponent
  ]
})
export class SuperAdminModule {}
