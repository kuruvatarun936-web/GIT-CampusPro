import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { QuestionService } from '../../services/question.service';
import { Question } from '../../models/question.model';

@Component({
  selector: 'app-add-question',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  templateUrl: './add-question.component.html',
  styleUrls: ['./add-question.component.scss']
})
export class AddQuestionComponent implements OnInit {
  questionForm!: FormGroup;
  readonly technologies = ['Python', 'Java', 'C#', 'SQL', 'HTML', 'CSS', 'JavaScript', 'Angular', '.NET', 'Aptitude'];
  readonly difficulties = ['Easy', 'Medium', 'Hard'];
  readonly statuses = ['Active', 'Inactive'];

  constructor(
    private readonly fb: FormBuilder,
    private readonly questionService: QuestionService,
    private readonly router: Router
  ) {}

  ngOnInit(): void {
    this.questionForm = this.fb.group({
      technology: ['', Validators.required],
      category: ['', Validators.required],
      difficulty: ['Easy', Validators.required],
      question: ['', [Validators.required, Validators.minLength(10)]],
      optionA: ['', Validators.required],
      optionB: ['', Validators.required],
      optionC: ['', Validators.required],
      optionD: ['', Validators.required],
      correctAnswer: ['A', Validators.required],
      explanation: ['', Validators.required],
      marks: [2, [Validators.required, Validators.min(1)]],
      status: ['Active', Validators.required]
    });
  }

  onSubmit(): void {
    if (this.questionForm.invalid) {
      this.questionForm.markAllAsTouched();
      return;
    }

    const formValue = this.questionForm.value;
    const question: Question = {
      id: 0,
      technology: formValue.technology,
      category: formValue.category,
      difficulty: formValue.difficulty,
      question: formValue.question,
      optionA: formValue.optionA,
      optionB: formValue.optionB,
      optionC: formValue.optionC,
      optionD: formValue.optionD,
      correctAnswer: formValue.correctAnswer,
      explanation: formValue.explanation,
      marks: formValue.marks,
      status: formValue.status,
      createdDate: new Date().toISOString().split('T')[0]
    };

    this.questionService.addQuestion(question);
    this.router.navigate(['/question-bank']);
  }
}
