import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable } from 'rxjs';
import { Student } from '../models/student.model';

@Injectable({
  providedIn: 'root'
})
export class StudentService {
  private readonly apiUrl = 'mock-data/students.json';
  private readonly storageKey = 'gti-campuspro-current-student';
  private readonly studentsSubject = new BehaviorSubject<Student[]>([]);
  private readonly currentStudentSubject = new BehaviorSubject<Student | null>(null);
  readonly students$ = this.studentsSubject.asObservable();
  readonly currentStudent$ = this.currentStudentSubject.asObservable();

  constructor(private readonly http: HttpClient) {
    this.restoreCurrentStudent();
    this.loadStudents();
  }

  loadStudents(): void {
    this.http.get<Student[]>(this.apiUrl).subscribe((data) => {
      this.studentsSubject.next(data);
      if (!this.currentStudentSubject.value) {
        const stored = this.readStoredStudent();
        if (stored) {
          this.currentStudentSubject.next(stored);
        }
      }
    });
  }

  getStudents(): Observable<Student[]> {
    return this.students$;
  }

  getCurrentStudent(): Observable<Student | null> {
    return this.currentStudent$;
  }

  addStudent(student: Student): void {
    const updated = [...this.studentsSubject.value, student];
    this.studentsSubject.next(updated);
    this.currentStudentSubject.next(student);
    this.writeStoredStudent(student);
  }

  private restoreCurrentStudent(): void {
    const storedStudent = this.readStoredStudent();
    if (storedStudent) {
      this.currentStudentSubject.next(storedStudent);
    }
  }

  private readStoredStudent(): Student | null {
    if (typeof window === 'undefined') {
      return null;
    }

    const storedValue = window.sessionStorage.getItem(this.storageKey);
    if (!storedValue) {
      return null;
    }

    try {
      return JSON.parse(storedValue) as Student;
    } catch {
      window.sessionStorage.removeItem(this.storageKey);
      return null;
    }
  }

  private writeStoredStudent(student: Student): void {
    if (typeof window !== 'undefined') {
      window.sessionStorage.setItem(this.storageKey, JSON.stringify(student));
    }
  }
}
