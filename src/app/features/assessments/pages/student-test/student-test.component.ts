import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { AssessmentLinkService } from '../../services/assessment-link.service';
import { AssessmentLink } from '../../models/assessment-link.model';

@Component({
  selector: 'app-student-test',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './student-test.component.html',
  styleUrls: ['./student-test.component.scss']
})
export class StudentTestComponent implements OnInit {
  linkData: AssessmentLink | null = null;
  agreed = false;

  constructor(
    private readonly route: ActivatedRoute,
    private readonly assessmentLinkService: AssessmentLinkService
  ) {}

  ngOnInit(): void {
    const assessmentCode = this.route.snapshot.paramMap.get('assessmentCode') ?? '';
    this.assessmentLinkService.getLinks().subscribe((links) => {
      this.linkData = links.find((link) => link.assessmentCode.replace(/^ASM-/, 'ASM') === assessmentCode) ?? null;
    });
  }
}
