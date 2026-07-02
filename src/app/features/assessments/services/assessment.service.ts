import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable, map } from 'rxjs';
import { Assessment } from '../models/assessment.model';

@Injectable({
  providedIn: 'root'
})
export class AssessmentService {
  private readonly apiUrl = 'mock-data/assessments.json';
  private readonly assessmentsSubject = new BehaviorSubject<Assessment[]>([]);
  readonly assessments$ = this.assessmentsSubject.asObservable();

  constructor(private readonly http: HttpClient) {
    this.loadAssessments();
  }

  loadAssessments(): void {
    this.http.get<Assessment[]>(this.apiUrl).subscribe({
      next: (data) => this.assessmentsSubject.next(data),
      error: (error) => console.error('Error loading assessments', error)
    });
  }

  getAssessments(): Observable<Assessment[]> {
    return this.assessments$;
  }

  getAssessmentById(id: number): Observable<Assessment | undefined> {
    return this.assessments$.pipe(
      map((assessments) => assessments.find((assessment) => assessment.id === id))
    );
  }

  addAssessment(assessment: Assessment): void {
    const current = this.assessmentsSubject.value;
    const nextId = current.length ? Math.max(...current.map((item) => item.id)) + 1 : 1;
    const newAssessment: Assessment = {
      ...assessment,
      id: nextId,
      createdDate: assessment.createdDate || new Date().toISOString().split('T')[0]
    };
    this.assessmentsSubject.next([newAssessment, ...current]);
  }

  updateAssessment(updatedAssessment: Assessment): void {
    const updated = this.assessmentsSubject.value.map((assessment) =>
      assessment.id === updatedAssessment.id ? updatedAssessment : assessment
    );

    this.assessmentsSubject.next(updated);
  }

  deleteAssessment(id: number): void {
    const updated = this.assessmentsSubject.value.filter((assessment) => assessment.id !== id);
    this.assessmentsSubject.next(updated);
  }
}
