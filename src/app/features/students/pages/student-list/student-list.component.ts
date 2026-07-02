import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';

import { Student } from '../../models/student.model';
import { StudentService } from '../../services/student.service';

@Component({
  selector: 'app-student-list',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './student-list.component.html',
  styleUrls: ['./student-list.component.scss']
})
export class StudentListComponent implements OnInit {

  students: Student[] = [];
  filteredStudents: Student[] = [];

  searchText = '';

  selectedCollege = '';
  selectedBranch = '';
  selectedYear = '';
  selectedStatus = '';

  totalStudents = 0;
  activeStudents = 0;
  inactiveStudents = 0;
  averageScore = 0;

  constructor(
    private studentService: StudentService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.loadStudents();
    console.log("Student List Loaded");
  }

  loadStudents(): void {

    this.studentService.getStudents().subscribe({

      next: (response) => {

        this.students = response;
        this.filteredStudents = response;

        this.calculateStatistics();

      },

      error: (err) => {

        console.error('Error loading students', err);

      }

    });

  }

  calculateStatistics(): void {

    this.totalStudents = this.students.length;

    this.activeStudents = this.students.filter(x => x.status === 'Active').length;

    this.inactiveStudents = this.students.filter(x => x.status === 'Inactive').length;

    if (this.students.length > 0) {

      const total = this.students.reduce((sum, item) => sum + item.averageScore, 0);

      this.averageScore = Math.round(total / this.students.length);

    }

  }

  searchStudent(): void {

    this.filteredStudents = this.students.filter(student => {

      const matchSearch =

        student.fullName.toLowerCase().includes(this.searchText.toLowerCase()) ||

        student.studentId.toLowerCase().includes(this.searchText.toLowerCase()) ||

        student.hallTicket.toLowerCase().includes(this.searchText.toLowerCase());

      const matchCollege =
        this.selectedCollege === '' ||
        student.college === this.selectedCollege;

      const matchBranch =
        this.selectedBranch === '' ||
        student.branch === this.selectedBranch;

      const matchYear =
        this.selectedYear === '' ||
        student.year === this.selectedYear;

      const matchStatus =
        this.selectedStatus === '' ||
        student.status === this.selectedStatus;

      return matchSearch &&
             matchCollege &&
             matchBranch &&
             matchYear &&
             matchStatus;

    });

  }

  addStudent(): void {
    this.router.navigate(['/students/add']);
  }

  viewStudent(id: number): void {
    this.router.navigate(['/students/view', id]);
  }

  editStudent(id: number): void {
    this.router.navigate(['/students/edit', id]);
  }

  deleteStudent(student: Student): void {

    const ok = confirm(`Delete ${student.fullName}?`);

    if (!ok) {
      return;
    }

    this.students = this.students.filter(x => x.id !== student.id);

    this.filteredStudents = [...this.students];

    this.calculateStatistics();

  }

}