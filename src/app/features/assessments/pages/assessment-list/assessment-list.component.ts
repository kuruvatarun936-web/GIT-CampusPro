import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AssessmentService } from '../../services/assessment.service';
import { Assessment } from '../../models/assessment.model';
import { ConfirmationDialogComponent } from '../../../../shared/components/confirmation-dialog/confirmation-dialog.component';

@Component({
  selector: 'app-assessment-list',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink, ConfirmationDialogComponent],
  templateUrl: './assessment-list.component.html',
  styleUrls: ['./assessment-list.component.scss']
})
export class AssessmentListComponent implements OnInit {
  assessments: Assessment[] = [];
  filteredAssessments: Assessment[] = [];
  searchText = '';
  selectedTechnology = '';
  selectedStatus = '';
  showDeleteDialog = false;
  selectedAssessmentId: number | null = null;

  readonly technologies = ['All', 'Python', 'Java', 'SQL', 'Angular', '.NET'];
  readonly statuses = ['All', 'Draft', 'Scheduled', 'Completed', 'Cancelled'];

  constructor(
    private readonly assessmentService: AssessmentService,
    private readonly router: Router
  ) {}

  ngOnInit(): void {
    this.assessmentService.getAssessments().subscribe((data) => {
      this.assessments = data;
      this.filteredAssessments = data;
      this.applyFilters();
    });
  }

  applyFilters(): void {
    this.filteredAssessments = this.assessments.filter((assessment) => {
      const matchesSearch =
        assessment.assessmentName.toLowerCase().includes(this.searchText.toLowerCase()) ||
        assessment.assessmentCode.toLowerCase().includes(this.searchText.toLowerCase()) ||
        assessment.college.toLowerCase().includes(this.searchText.toLowerCase()) ||
        assessment.technology.toLowerCase().includes(this.searchText.toLowerCase());

      const matchesTechnology = !this.selectedTechnology || this.selectedTechnology === 'All' || assessment.technology === this.selectedTechnology;
      const matchesStatus = !this.selectedStatus || this.selectedStatus === 'All' || assessment.status === this.selectedStatus;

      return matchesSearch && matchesTechnology && matchesStatus;
    });
  }

  openDeleteDialog(assessmentId: number): void {
    this.selectedAssessmentId = assessmentId;
    this.showDeleteDialog = true;
  }

  confirmDelete(): void {
    if (this.selectedAssessmentId !== null) {
      this.assessmentService.deleteAssessment(this.selectedAssessmentId);
      this.selectedAssessmentId = null;
      this.showDeleteDialog = false;
      this.applyFilters();
    }
  }

  cancelDelete(): void {
    this.selectedAssessmentId = null;
    this.showDeleteDialog = false;
  }

  get totalAssessments(): number {
    return this.assessments.length;
  }

  get scheduledAssessments(): number {
    return this.assessments.filter((assessment) => assessment.status === 'Scheduled').length;
  }

  get completedAssessments(): number {
    return this.assessments.filter((assessment) => assessment.status === 'Completed').length;
  }

  get draftAssessments(): number {
    return this.assessments.filter((assessment) => assessment.status === 'Draft').length;
  }
}
