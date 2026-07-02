import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable } from 'rxjs';
import { StudentResult } from '../models/student.model';

@Injectable({
  providedIn: 'root'
})
export class StudentResultService {
  private readonly apiUrl = 'mock-data/student-results.json';
  private readonly storageKey = 'gti-campuspro-student-results';
  private readonly resultsSubject = new BehaviorSubject<StudentResult[]>([]);
  readonly results$ = this.resultsSubject.asObservable();

  constructor(private readonly http: HttpClient) {
    this.loadResults();
  }

  loadResults(): void {
    const storedResults = this.readStoredResults();
    if (storedResults.length > 0) {
      this.resultsSubject.next(storedResults);
      return;
    }

    this.http.get<StudentResult[]>(this.apiUrl).subscribe((data) => {
      this.resultsSubject.next(data);
      this.writeStoredResults(data);
    });
  }

  getResults(): Observable<StudentResult[]> {
    return this.results$;
  }

  addResult(result: StudentResult): void {
    const updated = [...this.resultsSubject.value, result];
    this.resultsSubject.next(updated);
    this.writeStoredResults(updated);
  }

  private readStoredResults(): StudentResult[] {
    if (typeof window === 'undefined') {
      return [];
    }

    const storedValue = window.sessionStorage.getItem(this.storageKey);
    if (!storedValue) {
      return [];
    }

    try {
      return JSON.parse(storedValue) as StudentResult[];
    } catch {
      window.sessionStorage.removeItem(this.storageKey);
      return [];
    }
  }

  private writeStoredResults(results: StudentResult[]): void {
    if (typeof window !== 'undefined') {
      window.sessionStorage.setItem(this.storageKey, JSON.stringify(results));
    }
  }
}
