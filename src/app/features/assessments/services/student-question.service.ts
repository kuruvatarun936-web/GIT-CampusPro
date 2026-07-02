import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { StudentQuestion } from '../models/student.model';

@Injectable({
  providedIn: 'root'
})
export class StudentQuestionService {
  private readonly apiUrl = 'mock-data/student-questions.json';

  constructor(private readonly http: HttpClient) {}

  getQuestions(): Observable<StudentQuestion[]> {
    return this.http.get<StudentQuestion[]>(this.apiUrl);
  }
}
