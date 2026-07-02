import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable, map } from 'rxjs';
import { College } from '../models/college.model';

@Injectable({
  providedIn: 'root'
})
export class CollegeService {

private apiUrl = 'mock-data/colleges.json';

  private collegesSubject = new BehaviorSubject<College[]>([]);
  colleges$ = this.collegesSubject.asObservable();

  constructor(private http: HttpClient) {
    this.loadColleges();
  }

  // Load colleges from JSON
  loadColleges(): void {
    this.http.get<College[]>(this.apiUrl).subscribe({
      next: (data) => this.collegesSubject.next(data),
      error: (err) => console.error('Error loading colleges', err)
    });
  }

  // Get all colleges
  getColleges(): Observable<College[]> {
    return this.colleges$;
  }

  // Get college by Id
  getCollegeById(id: number): Observable<College | undefined> {
    return this.colleges$.pipe(
      map(colleges => colleges.find(c => c.id === id))
    );
  }

  // Search colleges
  searchCollege(keyword: string): Observable<College[]> {
    return this.colleges$.pipe(
      map(colleges =>
        colleges.filter(college =>
          college.collegeName.toLowerCase().includes(keyword.toLowerCase()) ||
          college.collegeCode.toLowerCase().includes(keyword.toLowerCase()) ||
          college.city.toLowerCase().includes(keyword.toLowerCase())
        )
      )
    );
  }

  // Filter colleges
  filterColleges(
    state?: string,
    university?: string,
    collegeType?: string,
    status?: string
  ): Observable<College[]> {

    return this.colleges$.pipe(
      map(colleges =>
        colleges.filter(college =>
          (!state || college.state === state) &&
          (!university || college.university === university) &&
          (!collegeType || college.collegeType === collegeType) &&
          (!status || college.status === status)
        )
      )
    );
  }

  // Add College (temporary)
  addCollege(college: College): void {
    const current = this.collegesSubject.value;
    college.id = current.length + 1;
    this.collegesSubject.next([...current, college]);
  }

  // Update College
  updateCollege(updatedCollege: College): void {
    const updated = this.collegesSubject.value.map(college =>
      college.id === updatedCollege.id ? updatedCollege : college
    );

    this.collegesSubject.next(updated);
  }

  // Delete College
  deleteCollege(id: number): void {
    const updated = this.collegesSubject.value.filter(college => college.id !== id);
    this.collegesSubject.next(updated);
  }

  // Dashboard Statistics
  getStatistics() {

    const colleges = this.collegesSubject.value;

    return {
      totalColleges: colleges.length,

      engineeringColleges:
        colleges.filter(c => c.collegeType === 'Engineering').length,

      degreeColleges:
        colleges.filter(c => c.collegeType === 'Degree').length,

      activeColleges:
        colleges.filter(c => c.status === 'Active').length,

      inactiveColleges:
        colleges.filter(c => c.status === 'Inactive').length
    };
  }

}