import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-teachers',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './teachers.component.html',
  styleUrls: ['./teachers.component.css']
})
export class TeachersComponent {
  searchTerm: string = '';

  teachers = [
    { name: 'Ravi Shinde', subject: 'Mathematics', school: 'Pune High School', experience: 8 },
    { name: 'Meena Patil', subject: 'Science', school: 'Nashik Public School', experience: 5 },
    { name: 'Ajay Kulkarni', subject: 'English', school: 'Nagpur City School', experience: 10 },
    { name: 'Priya Joshi', subject: 'Computer', school: 'Mumbai Model School', experience: 3 },
  ];

  filteredTeachers() {
    return this.teachers.filter(t =>
      t.name.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
      t.subject.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
      t.school.toLowerCase().includes(this.searchTerm.toLowerCase())
    );
  }

  addTeacher() {
    alert('Add Teacher form will open here.');
  }

  editTeacher(teacher: any) {
    alert(`Edit Teacher: ${teacher.name}`);
  }

  deleteTeacher(teacher: any) {
    if (confirm(`Are you sure to delete ${teacher.name}?`)) {
      this.teachers = this.teachers.filter(t => t !== teacher);
    }
  }
}
