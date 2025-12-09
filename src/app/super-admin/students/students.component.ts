import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

interface Student {
  id: number;
  studentName: string;
  schoolName: string;
  location: string;
  class: string;
  remark?: string;
}

@Component({
  selector: 'app-students',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './students.component.html',
  styleUrls: ['./students.component.css'],
})
export class StudentsComponent {
  students: Student[] = [
    {
      id: 1,
      studentName: 'Suraj Patil',
      schoolName: 'Greenwood High School',
      location: 'CSMT',
      class: '10th',
      remark: 'Excellent',
    },
    {
      id: 2,
      studentName: 'Meera Joshi',
      schoolName: 'Greenwood High School',
      location: 'CSMT',
      class: '9th',
      remark: 'Good',
    },
    {
      id: 3,
      studentName: 'suraj vasave',
      schoolName: 'MKD school',
      location: 'Virar',
      class:'10th',
      remark: 'excellent'
    },
    {
      id: 4,
      studentName: 'vinod waghmare',
      schoolName: 'YMG international school',
      location: 'Borivali',
      class:'12th',
      remark: 'Good'
    },
    {
      id: 5,
      studentName: 'Atul tiwari',
      schoolName: 'Nido international school',
      location: 'Dadar',
      class:'11th',
      remark: 'Good'
    },
    {
      id: 6,
      studentName: 'sahil sah',
      schoolName: 'Nido international school',
      location: 'navi mumbai',
      class:'9th',
      remark: 'Excellent'
    },
    {
      id: 7,
      studentName: 'Himanshu Rajak',
      schoolName: 'public high school',
      location: 'Thane',
      class:'10th',
      remark: 'Good'
    }
  ];

  newStudent: Partial<Student> = {
    studentName: '',
    schoolName: '',
    location: '',
    class: '',
    remark: '',
  };

  editStudentId: number | null = null;
  searchTerm: string = '';
  showStudentForm: boolean = false;

  get filteredStudents(): Student[] {
    const term = this.searchTerm.toLowerCase().trim();
    return this.students.filter(
      (student) =>
        student.studentName.toLowerCase().includes(term) ||
        student.schoolName.toLowerCase().includes(term) ||
        student.location.toLowerCase().includes(term) ||
        student.class.toLowerCase().includes(term) ||
        (student.remark?.toLowerCase().includes(term) ?? false)
    );
  }

  openStudentForm(student?: Student) {
    if (student) {
      this.editStudentId = student.id;
      this.newStudent = { ...student };
    } else {
      this.resetForm();
    }
    this.showStudentForm = true;
  }

  closeStudentForm() {
    this.resetForm();
    this.showStudentForm = false;
  }

  addStudent() {
    if (this.isValidStudent()) {
      const newId = this.students.length
        ? Math.max(...this.students.map((s) => s.id)) + 1
        : 1;

      this.students.push({
        id: newId,
        studentName: this.newStudent.studentName!.trim(),
        schoolName: this.newStudent.schoolName!.trim(),
        location: this.newStudent.location!.trim(),
        class: this.newStudent.class!.trim(),
        remark: this.newStudent.remark?.trim() ?? '',
      });

      this.closeStudentForm();
    } else {
      alert(
        'Please enter Student Name, School Name, Location, and Class.'
      );
    }
  }

  updateStudent() {
    if (this.isValidStudent() && this.editStudentId !== null) {
      const index = this.students.findIndex((s) => s.id === this.editStudentId);
      if (index !== -1) {
        this.students[index] = {
          id: this.editStudentId,
          studentName: this.newStudent.studentName!.trim(),
          schoolName: this.newStudent.schoolName!.trim(),
          location: this.newStudent.location!.trim(),
          class: this.newStudent.class!.trim(),
          remark: this.newStudent.remark?.trim() ?? '',
        };
      }
      this.closeStudentForm();
    } else {
      alert(
        'Please enter Student Name, School Name, Location, and Class.'
      );
    }
  }

  deleteStudent(id: number) {
    if (confirm('Are you sure you want to delete this student?')) {
      this.students = this.students.filter((s) => s.id !== id);
    }
  }

  private resetForm() {
    this.newStudent = {
      studentName: '',
      schoolName: '',
      location: '',
      class: '',
      remark: '',
    };
    this.editStudentId = null;
  }

  private isValidStudent(): boolean {
    return !!(
      this.newStudent.studentName?.trim() &&
      this.newStudent.schoolName?.trim() &&
      this.newStudent.location?.trim() &&
      this.newStudent.class?.trim()
    );
  }
}
