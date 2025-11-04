import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { SharedDataService, School } from '../../services/shared-data.service';

@Component({
  selector: 'app-schools',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './schools.component.html',
  styleUrls: ['./schools.component.css'],
})
export class SchoolsComponent implements OnInit {
  schools: School[] = [];
  newSchool: Partial<School> = { name: '', location: '' };
  editSchoolId: number | null = null;
  searchTerm: string = '';
  showSchoolForm: boolean = false;

  constructor(private sharedData: SharedDataService) {}

  ngOnInit() {
    this.sharedData.schools$.subscribe(schools => {
      this.schools = schools;
    });
  }

  get filteredSchools(): School[] {
    const term = this.searchTerm.toLowerCase().trim();
    return this.schools.filter(
      school =>
        school.name.toLowerCase().includes(term) ||
        school.location.toLowerCase().includes(term)
    );
  }

  openSchoolForm(school?: School) {
    if (school) {
      this.editSchoolId = school.id;
      this.newSchool = { ...school };
    } else {
      this.resetForm();
    }
    this.showSchoolForm = true;
  }

  closeSchoolForm() {
    this.resetForm();
    this.showSchoolForm = false;
  }

  addSchool() {
    if (this.isValidSchool()) {
      const newId = this.schools.length
        ? Math.max(...this.schools.map(s => s.id)) + 1
        : 1;
      this.sharedData.addSchool({
        id: newId,
        name: this.newSchool.name!.trim(),
        location: this.newSchool.location!.trim(),
      });
      this.closeSchoolForm();
    } else {
      alert('Please enter both school name and location.');
    }
  }

  updateSchool() {
    if (this.isValidSchool() && this.editSchoolId !== null) {
      this.sharedData.updateSchool({
        id: this.editSchoolId,
        name: this.newSchool.name!.trim(),
        location: this.newSchool.location!.trim(),
      });
      this.closeSchoolForm();
    } else {
      alert('Please enter both school name and location.');
    }
  }

  deleteSchool(id: number) {
    if (confirm('Are you sure you want to delete this school?')) {
      this.sharedData.deleteSchool(id);
    }
  }

  private resetForm() {
    this.newSchool = { name: '', location: '' };
    this.editSchoolId = null;
  }

  private isValidSchool(): boolean {
    return !!(this.newSchool.name?.trim() && this.newSchool.location?.trim());
  }
}
