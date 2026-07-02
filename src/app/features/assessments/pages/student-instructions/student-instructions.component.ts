import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { AssessmentLinkService } from '../../services/assessment-link.service';
import { AssessmentLink } from '../../models/assessment-link.model';
import { normalizeAssessmentCode } from '../../utils/assessment-route.util';

@Component({
  selector: 'app-student-instructions',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './student-instructions.component.html',
  styleUrls: ['./student-instructions.component.scss']
})
export class StudentInstructionsComponent implements OnInit {
  linkData: AssessmentLink | null = null;
  errorMessage = '';

  constructor(
    private readonly route: ActivatedRoute,
    private readonly router: Router,
    private readonly assessmentLinkService: AssessmentLinkService
  ) {}

  ngOnInit(): void {
    const assessmentCode = this.route.snapshot.paramMap.get('assessmentCode') ?? '';
    this.assessmentLinkService.getLinks().subscribe((links) => {
      this.linkData = links.find((link) => normalizeAssessmentCode(link.assessmentCode) === normalizeAssessmentCode(assessmentCode)) ?? null;
      this.errorMessage = this.linkData ? '' : 'The requested assessment could not be found. Please return and try again.';
    });
  }

  startAssessment(): void {
    if (!this.linkData) {
      this.errorMessage = 'The requested assessment could not be found. Please return and try again.';
      return;
    }

    this.router.navigate(['/test/exam', normalizeAssessmentCode(this.linkData.assessmentCode)]);
  }
}
