import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { QuestionService } from '../../services/question.service';
import { Question } from '../../models/question.model';
import { ConfirmationDialogComponent } from '../../../../shared/components/confirmation-dialog/confirmation-dialog.component';

@Component({
  selector: 'app-question-list',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink, ConfirmationDialogComponent],
  templateUrl: './question-list.component.html',
  styleUrls: ['./question-list.component.scss']
})
export class QuestionListComponent implements OnInit {
  questions: Question[] = [];
  filteredQuestions: Question[] = [];
  searchText = '';
  selectedTechnology = '';
  selectedDifficulty = '';
  selectedStatus = '';

  showDeleteDialog = false;
  selectedQuestionId: number | null = null;

  readonly technologies = ['All', 'Python', 'Java', 'SQL', 'Angular', '.NET', 'JavaScript', 'HTML', 'CSS', 'Aptitude'];
  readonly difficulties = ['All', 'Easy', 'Medium', 'Hard'];
  readonly statuses = ['All', 'Active', 'Inactive'];

  constructor(
    private readonly questionService: QuestionService,
    private readonly router: Router
  ) {}

  ngOnInit(): void {
    this.questionService.getQuestions().subscribe((data) => {
      this.questions = data;
      this.filteredQuestions = data;
      this.applyFilters();
    });
  }

  applyFilters(): void {
    this.filteredQuestions = this.questions.filter((question) => {
      const matchesSearch =
        question.question.toLowerCase().includes(this.searchText.toLowerCase()) ||
        question.technology.toLowerCase().includes(this.searchText.toLowerCase()) ||
        question.category.toLowerCase().includes(this.searchText.toLowerCase());

      const matchesTechnology = !this.selectedTechnology || this.selectedTechnology === 'All' || question.technology === this.selectedTechnology;
      const matchesDifficulty = !this.selectedDifficulty || this.selectedDifficulty === 'All' || question.difficulty === this.selectedDifficulty;
      const matchesStatus = !this.selectedStatus || this.selectedStatus === 'All' || question.status === this.selectedStatus;

      return matchesSearch && matchesTechnology && matchesDifficulty && matchesStatus;
    });
  }

  openDeleteDialog(questionId: number): void {
    this.selectedQuestionId = questionId;
    this.showDeleteDialog = true;
  }

  confirmDelete(): void {
    if (this.selectedQuestionId !== null) {
      this.questionService.deleteQuestion(this.selectedQuestionId);
      this.selectedQuestionId = null;
      this.showDeleteDialog = false;
      this.applyFilters();
    }
  }

  cancelDelete(): void {
    this.selectedQuestionId = null;
    this.showDeleteDialog = false;
  }

  get totalQuestions(): number {
    return this.questions.length;
  }

  get activeQuestions(): number {
    return this.questions.filter((question) => question.status === 'Active').length;
  }

  get pythonQuestions(): number {
    return this.questions.filter((question) => question.technology === 'Python').length;
  }

  get javaQuestions(): number {
    return this.questions.filter((question) => question.technology === 'Java').length;
  }
}
