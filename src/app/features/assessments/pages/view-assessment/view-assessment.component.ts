import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { AssessmentService } from '../../services/assessment.service';
import { Assessment } from '../../models/assessment.model';

@Component({
  selector: 'app-view-assessment',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './view-assessment.component.html',
  styleUrls: ['./view-assessment.component.scss']
})
export class ViewAssessmentComponent implements OnInit {
  assessment: Assessment | null = null;

  constructor(
    private readonly route: ActivatedRoute,
    private readonly assessmentService: AssessmentService
  ) {}

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.assessmentService.getAssessmentById(id).subscribe((data) => {
      this.assessment = data ?? null;
    });
  }
}
