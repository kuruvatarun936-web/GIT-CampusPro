import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { StudentResultService } from '../../services/student-result.service';
import { StudentResult } from '../../models/student.model';
import { normalizeAssessmentCode } from '../../utils/assessment-route.util';

@Component({
  selector: 'app-student-result',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './student-result.component.html',
  styleUrls: ['./student-result.component.scss']
})
export class StudentResultComponent implements OnInit {
  result: StudentResult | null = null;
  message = '';

  constructor(
    private readonly route: ActivatedRoute,
    private readonly router: Router,
    private readonly resultService: StudentResultService
  ) {}

  ngOnInit(): void {
    const assessmentCode = this.route.snapshot.paramMap.get('assessmentCode') ?? '';
    this.resultService.getResults().subscribe((results) => {
      this.result = results.find((item) => normalizeAssessmentCode(item.assessmentCode) === normalizeAssessmentCode(assessmentCode)) ?? null;
      this.message = this.result ? '' : 'No result is available for this assessment yet.';
    });
  }

  goHome(): void {
    this.router.navigate(['/dashboard']);
  }

  downloadResult(): void {
    this.message = 'PDF download will be implemented after backend integration.';
  }
}
