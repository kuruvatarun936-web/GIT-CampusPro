import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable, map } from 'rxjs';
import { AssessmentLink } from '../models/assessment-link.model';

@Injectable({
  providedIn: 'root'
})
export class AssessmentLinkService {
  private readonly apiUrl = 'mock-data/assessment-links.json';
  private readonly linksSubject = new BehaviorSubject<AssessmentLink[]>([]);
  readonly links$ = this.linksSubject.asObservable();

  constructor(private readonly http: HttpClient) {
    this.loadLinks();
  }

  loadLinks(): void {
    this.http.get<AssessmentLink[]>(this.apiUrl).subscribe({
      next: (data) => this.linksSubject.next(data),
      error: (error) => console.error('Error loading assessment links', error)
    });
  }

  getLinks(): Observable<AssessmentLink[]> {
    return this.links$;
  }

  getLinkByAssessmentCode(assessmentCode: string): Observable<AssessmentLink | undefined> {
    return this.links$.pipe(
      map((links) => links.find((link) => link.assessmentCode === assessmentCode))
    );
  }

  togglePublished(assessmentCode: string): void {
    const updated = this.linksSubject.value.map((link) =>
      link.assessmentCode === assessmentCode ? { ...link, published: !link.published } : link
    );
    this.linksSubject.next(updated);
  }
}
