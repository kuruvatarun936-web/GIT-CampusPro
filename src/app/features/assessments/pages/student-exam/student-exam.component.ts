import { Component, OnDestroy, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { Subject, takeUntil } from 'rxjs';
import { AssessmentLinkService } from '../../services/assessment-link.service';
import { StudentQuestionService } from '../../services/student-question.service';
import { StudentResultService } from '../../services/student-result.service';
import { StudentService } from '../../services/student.service';
import { AssessmentLink } from '../../models/assessment-link.model';
import { Student, StudentQuestion, StudentResult } from '../../models/student.model';
import { normalizeAssessmentCode } from '../../utils/assessment-route.util';

@Component({
  selector: 'app-student-exam',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './student-exam.component.html',
  styleUrls: ['./student-exam.component.scss']
})
export class StudentExamComponent implements OnInit, OnDestroy {
  linkData: AssessmentLink | null = null;
  currentStudent: Student | null = null;
  questions: StudentQuestion[] = [];
  currentIndex = 0;
  answers: Record<number, string> = {};
  markedForReview: number[] = [];
  timeRemaining = 45 * 60;
  showConfirm = false;
  hasSubmitted = false;
  errorMessage = '';
  private readonly destroy$ = new Subject<void>();
  private timerId: number | undefined;
  private readonly beforeUnloadHandler = (event: BeforeUnloadEvent): void => {
    event.preventDefault();
    event.returnValue = '';
  };

  constructor(
    private readonly route: ActivatedRoute,
    private readonly router: Router,
    private readonly assessmentLinkService: AssessmentLinkService,
    private readonly questionService: StudentQuestionService,
    private readonly resultService: StudentResultService,
    private readonly studentService: StudentService
  ) {}

  ngOnInit(): void {
    window.addEventListener('beforeunload', this.beforeUnloadHandler);

    const assessmentCode = this.route.snapshot.paramMap.get('assessmentCode') ?? '';
    this.assessmentLinkService.getLinks().pipe(takeUntil(this.destroy$)).subscribe((links) => {
      this.linkData = links.find((link) => normalizeAssessmentCode(link.assessmentCode) === normalizeAssessmentCode(assessmentCode)) ?? null;
      this.errorMessage = this.linkData ? '' : 'The selected assessment is unavailable.';
    });

    this.questionService.getQuestions().pipe(takeUntil(this.destroy$)).subscribe((questions) => {
      this.questions = questions.slice(0, 4);
    });

    this.studentService.getCurrentStudent().pipe(takeUntil(this.destroy$)).subscribe((student) => {
      this.currentStudent = student;
    });

    this.startTimer();
  }

  ngOnDestroy(): void {
    if (this.timerId) {
      clearInterval(this.timerId);
    }
    window.removeEventListener('beforeunload', this.beforeUnloadHandler);
    this.destroy$.next();
    this.destroy$.complete();
  }

  startTimer(): void {
    this.timerId = window.setInterval(() => {
      if (this.timeRemaining > 0) {
        this.timeRemaining -= 1;
      } else {
        this.submitAssessment();
      }
    }, 1000);
  }

  get currentQuestion(): StudentQuestion | undefined {
    return this.questions[this.currentIndex];
  }

  get formattedTime(): string {
    const minutes = Math.floor(this.timeRemaining / 60);
    const seconds = this.timeRemaining % 60;
    return `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
  }

  getOptionLabel(question: StudentQuestion, option: string): string {
    switch (option) {
      case 'A':
        return question.optionA;
      case 'B':
        return question.optionB;
      case 'C':
        return question.optionC;
      default:
        return question.optionD;
    }
  }

  selectOption(option: string): void {
    const question = this.currentQuestion;
    if (!question) {
      return;
    }
    this.answers[question.id] = option;
    this.markedForReview = this.markedForReview.filter((id) => id !== question.id);
  }

  previous(): void {
    if (this.currentIndex > 0) {
      this.currentIndex -= 1;
    }
  }

  next(): void {
    if (this.currentIndex < this.questions.length - 1) {
      this.currentIndex += 1;
    }
  }

  markForReview(): void {
    const question = this.currentQuestion;
    if (!question) {
      return;
    }
    if (!this.markedForReview.includes(question.id)) {
      this.markedForReview.push(question.id);
    }
  }

  clearAnswer(): void {
    const question = this.currentQuestion;
    if (!question) {
      return;
    }
    delete this.answers[question.id];
    this.markedForReview = this.markedForReview.filter((id) => id !== question.id);
  }

  goToQuestion(index: number): void {
    this.currentIndex = index;
  }

  confirmSubmit(): void {
    this.showConfirm = true;
  }

  cancelSubmit(): void {
    this.showConfirm = false;
  }

  submitAssessment(): void {
    if (this.hasSubmitted) {
      return;
    }

    if (!this.linkData) {
      this.errorMessage = 'Assessment details are unavailable. Please try again.';
      return;
    }

    if (!this.currentStudent) {
      this.errorMessage = 'Student details were not found. Please register again.';
      return;
    }

    this.hasSubmitted = true;
    if (this.timerId) {
      clearInterval(this.timerId);
    }

    const correctAnswers = this.questions.filter((question) => this.answers[question.id] === question.correctAnswer).length;
    const wrongAnswers = this.questions.filter((question) => !!this.answers[question.id] && this.answers[question.id] !== question.correctAnswer).length;
    const unanswered = this.questions.length - correctAnswers - wrongAnswers;
    const score = correctAnswers * 4 - wrongAnswers * 1;
    const percentage = Math.round((score / (this.questions.length * 4)) * 100);
    const passed = score >= 12;
    const elapsedSeconds = Math.max(0, 45 * 60 - this.timeRemaining);

    const result: StudentResult = {
      id: Date.now(),
      assessmentCode: this.linkData.assessmentCode,
      studentName: this.currentStudent.fullName,
      assessmentName: this.linkData.assessmentName,
      technology: this.linkData.technology,
      score,
      correctAnswers,
      wrongAnswers,
      unanswered,
      percentage,
      passed,
      timeTaken: `${Math.floor(elapsedSeconds / 60)}m ${String(elapsedSeconds % 60).padStart(2, '0')}s`,
      submittedAt: new Date().toISOString()
    };

    this.resultService.addResult(result);
    this.router.navigate(['/test/result', normalizeAssessmentCode(this.linkData.assessmentCode)]);
  }
}
