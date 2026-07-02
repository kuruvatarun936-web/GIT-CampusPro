import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable, map } from 'rxjs';
import { Question } from '../models/question.model';

@Injectable({
  providedIn: 'root'
})
export class QuestionService {
  private readonly apiUrl = 'mock-data/questions.json';
  private readonly questionsSubject = new BehaviorSubject<Question[]>([]);
  readonly questions$ = this.questionsSubject.asObservable();

  constructor(private readonly http: HttpClient) {
    this.loadQuestions();
  }

  loadQuestions(): void {
    this.http.get<Question[]>(this.apiUrl).subscribe({
      next: (data) => this.questionsSubject.next(data),
      error: (error) => console.error('Error loading questions', error)
    });
  }

  getQuestions(): Observable<Question[]> {
    return this.questions$;
  }

  getQuestionById(id: number): Observable<Question | undefined> {
    return this.questions$.pipe(
      map((questions) => questions.find((question) => question.id === id))
    );
  }

  addQuestion(question: Question): void {
    const current = this.questionsSubject.value;
    const nextId = current.length ? Math.max(...current.map((item) => item.id)) + 1 : 1;

    const newQuestion: Question = {
      ...question,
      id: nextId,
      createdDate: question.createdDate || new Date().toISOString().split('T')[0]
    };

    this.questionsSubject.next([newQuestion, ...current]);
  }

  updateQuestion(updatedQuestion: Question): void {
    const updated = this.questionsSubject.value.map((question) =>
      question.id === updatedQuestion.id ? updatedQuestion : question
    );

    this.questionsSubject.next(updated);
  }

  deleteQuestion(id: number): void {
    const updated = this.questionsSubject.value.filter((question) => question.id !== id);
    this.questionsSubject.next(updated);
  }
}
