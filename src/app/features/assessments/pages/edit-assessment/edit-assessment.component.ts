import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { AssessmentService } from '../../services/assessment.service';
import { Assessment } from '../../models/assessment.model';

@Component({
  selector: 'app-edit-assessment',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  templateUrl: './edit-assessment.component.html',
  styleUrls: ['./edit-assessment.component.scss']
})
export class EditAssessmentComponent implements OnInit {
  assessmentForm!: FormGroup;
  assessmentId!: number;
  readonly technologies = ['Python', 'Java', 'SQL', 'Angular', '.NET'];
  readonly statuses = ['Draft', 'Scheduled', 'Completed', 'Cancelled'];

  constructor(
    private readonly fb: FormBuilder,
    private readonly route: ActivatedRoute,
    private readonly assessmentService: AssessmentService,
    private readonly router: Router
  ) {}

  ngOnInit(): void {
    this.assessmentForm = this.fb.group({
      assessmentName: ['', [Validators.required, Validators.minLength(4)]],
      technology: ['', Validators.required],
      college: ['', Validators.required],
      duration: [30, [Validators.required, Validators.min(1)]],
      totalQuestions: [20, [Validators.required, Validators.min(1)]],
      passingMarks: [10, [Validators.required, Validators.min(1)]],
      negativeMarks: [0.25, [Validators.required, Validators.min(0)]],
      randomQuestions: [true, Validators.required],
      startDate: ['', Validators.required],
      endDate: ['', Validators.required],
      status: ['Draft', Validators.required],
      description: ['', Validators.required]
    });

    this.assessmentId = Number(this.route.snapshot.paramMap.get('id'));

    this.assessmentService.getAssessmentById(this.assessmentId).subscribe((assessment) => {
      if (assessment) {
        this.assessmentForm.patchValue(assessment);
      }
    });
  }

  onSubmit(): void {
    if (this.assessmentForm.invalid) {
      this.assessmentForm.markAllAsTouched();
      return;
    }

    const formValue = this.assessmentForm.value;
    const updatedAssessment: Assessment = {
      id: this.assessmentId,
      assessmentCode: this.assessmentForm.value.assessmentCode ?? 'ASM-000',
      assessmentName: formValue.assessmentName,
      technology: formValue.technology,
      college: formValue.college,
      duration: formValue.duration,
      totalQuestions: formValue.totalQuestions,
      passingMarks: formValue.passingMarks,
      negativeMarks: formValue.negativeMarks,
      randomQuestions: formValue.randomQuestions,
      startDate: formValue.startDate,
      endDate: formValue.endDate,
      status: formValue.status,
      createdDate: new Date().toISOString().split('T')[0],
      description: formValue.description
    };

    this.assessmentService.updateAssessment(updatedAssessment);
    this.router.navigate(['/assessments']);
  }
}
