import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { AssessmentLinkService } from '../../services/assessment-link.service';
import { AssessmentLink } from '../../models/assessment-link.model';

@Component({
  selector: 'app-assessment-link',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './assessment-link.component.html',
  styleUrls: ['./assessment-link.component.scss']
})
export class AssessmentLinkComponent implements OnInit {

  linkData: AssessmentLink | null = null;

  copied = false;

  message = '';

  constructor(
    private readonly route: ActivatedRoute,
    private readonly router: Router,
    private readonly assessmentLinkService: AssessmentLinkService
  ) {}

  ngOnInit(): void {

    const id = Number(this.route.snapshot.paramMap.get('id'));

    this.assessmentLinkService.getLinks().subscribe(links => {

      this.linkData = links.find(x => x.id === id) ?? null;

    });

  }

  copyLink(): void {

    if (!this.linkData) return;

    navigator.clipboard.writeText(this.linkData.assessmentUrl);

    this.copied = true;

    this.message = "Assessment Link Copied Successfully";

    setTimeout(() => {

      this.copied = false;

      this.message = "";

    }, 2000);

  }

  openTest(): void {

    if (!this.linkData) return;

    this.router.navigate([
      '/test',
      this.linkData.assessmentCode.replace('-', '')
    ]);

  }

  toggleLink(): void {

    if (!this.linkData) return;

    this.linkData.published = !this.linkData.published;

    this.message = this.linkData.published
      ? "Assessment Link Enabled"
      : "Assessment Link Disabled";

    this.copied = true;

    setTimeout(() => {

      this.copied = false;

      this.message = "";

    }, 2000);

  }

  regenerateLink(): void {

    if (!this.linkData) return;

    const random = Math.floor(Math.random() * 100000);

    this.linkData.assessmentUrl =
      "http://localhost:4200/test/" +
      this.linkData.assessmentCode.replace('-', '') +
      "?v=" + random;

    this.message = "New Assessment Link Generated";

    this.copied = true;

    setTimeout(() => {

      this.copied = false;

      this.message = "";

    }, 2000);

  }

  downloadQR(): void {

    alert("QR Download will be implemented in the next version.");

  }

}