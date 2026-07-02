import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable, map } from 'rxjs';
import { ResultModel } from '../models/result.model';

@Injectable({
  providedIn: 'root'
})
export class ResultService {
  private readonly apiUrl = 'mock-data/results.json';
  private readonly resultsSubject = new BehaviorSubject<ResultModel[]>([]);
  readonly results$ = this.resultsSubject.asObservable();

  constructor(private readonly http: HttpClient) {
    this.loadResults();
  }

  loadResults(): void {
    this.http.get<ResultModel[]>(this.apiUrl).subscribe((data) => this.resultsSubject.next(data));
  }

  getResults(): Observable<ResultModel[]> {
    return this.results$;
  }

  getResultById(id: number): Observable<ResultModel | undefined> {
    return this.results$.pipe(map((results) => results.find((result) => result.id === id)));
  }

  deleteResult(id: number): void {
    const updated = this.resultsSubject.value.filter((result) => result.id !== id);
    this.resultsSubject.next(updated);
  }

  searchResults(query: string): Observable<ResultModel[]> {
    const normalized = query.trim().toLowerCase();
    return this.results$.pipe(
      map((results) => results.filter((result) => {
        const haystack = `${result.studentName} ${result.hallTicket} ${result.collegeName} ${result.technology}`.toLowerCase();
        return haystack.includes(normalized);
      }))
    );
  }

  filterResults(filters: Partial<Record<'college' | 'technology' | 'assessment' | 'status', string>>): Observable<ResultModel[]> {
    return this.results$.pipe(
      map((results) => results.filter((result) => {
        const matchesCollege = !filters.college || filters.college === 'All' || result.collegeName === filters.college;
        const matchesTechnology = !filters.technology || filters.technology === 'All' || result.technology === filters.technology;
        const matchesAssessment = !filters.assessment || filters.assessment === 'All' || result.assessmentName === filters.assessment;
        const matchesStatus = !filters.status || filters.status === 'All' || result.status === filters.status;
        return matchesCollege && matchesTechnology && matchesAssessment && matchesStatus;
      }))
    );
  }
}
