import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { ResultService } from '../../services/result.service';
import { ResultModel } from '../../models/result.model';

@Component({
  selector: 'app-result-list',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  template: `
    <div class="page-shell">
      <div class="page-header">
        <div>
          <h2>Results Management</h2>
          <p>Monitor student performance and track assessment outcomes.</p>
        </div>
        <button class="btn btn-primary" type="button">Export Results</button>
      </div>

      <div class="stats-grid">
        <div class="stat-card">
          <span class="stat-label">Total Results</span>
          <strong>{{ results.length }}</strong>
        </div>
        <div class="stat-card">
          <span class="stat-label">Pass Rate</span>
          <strong>{{ passRate }}%</strong>
        </div>
        <div class="stat-card">
          <span class="stat-label">Average Score</span>
          <strong>{{ averageScore }}%</strong>
        </div>
      </div>

      <div class="panel">
        <form [formGroup]="filtersForm" class="filters">
          <select formControlName="college">
            <option value="All">All Colleges</option>
            <option *ngFor="let college of colleges" [value]="college">{{ college }}</option>
          </select>
          <select formControlName="technology">
            <option value="All">All Technologies</option>
            <option *ngFor="let tech of technologies" [value]="tech">{{ tech }}</option>
          </select>
          <select formControlName="assessment">
            <option value="All">All Assessments</option>
            <option *ngFor="let item of assessments" [value]="item">{{ item }}</option>
          </select>
          <select formControlName="status">
            <option value="All">All Status</option>
            <option value="PASS">PASS</option>
            <option value="FAIL">FAIL</option>
          </select>
          <input formControlName="search" placeholder="Search by name, hall ticket or college" />
        </form>

        <div class="table-wrap" *ngIf="filteredResults.length; else emptyState">
          <table>
            <thead>
              <tr>
                <th>Student</th>
                <th>Hall Ticket</th>
                <th>Assessment</th>
                <th>Technology</th>
                <th>Score</th>
                <th>Status</th>
                <th>Submitted</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              <tr *ngFor="let result of filteredResults">
                <td>
                  <div class="student-cell">
                    <strong>{{ result.studentName }}</strong>
                    <span>{{ result.collegeName }}</span>
                  </div>
                </td>
                <td>{{ result.hallTicket }}</td>
                <td>{{ result.assessmentName }}</td>
                <td>{{ result.technology }}</td>
                <td>{{ result.score }}/{{ result.totalMarks }}</td>
                <td><span class="pill" [class.pass]="result.status === 'PASS'" [class.fail]="result.status === 'FAIL'">{{ result.status }}</span></td>
                <td>{{ result.submittedAt | date:'mediumDate' }}</td>
                <td><a [routerLink]="['/results/view', result.id]">View</a></td>
              </tr>
            </tbody>
          </table>
        </div>

        <ng-template #emptyState>
          <div class="empty-state">
            <h3>No results found</h3>
            <p>Adjust the filters or search term to view performance data.</p>
          </div>
        </ng-template>
      </div>
    </div>
  `,
  styles: [
    `:host{display:block;padding:24px;}` ,
    `.page-shell{display:flex;flex-direction:column;gap:20px;}` ,
    `.page-header{display:flex;justify-content:space-between;align-items:center;gap:16px;}` ,
    `.page-header h2{margin:0 0 4px;font-size:28px;}` ,
    `.page-header p{margin:0;color:#64748b;}` ,
    `.btn{border:none;padding:10px 14px;border-radius:8px;cursor:pointer;}` ,
    `.btn-primary{background:#2563eb;color:#fff;}` ,
    `.stats-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(180px,1fr));gap:16px;}` ,
    `.stat-card,.panel{background:#fff;border:1px solid #e2e8f0;border-radius:14px;padding:16px;box-shadow:0 10px 30px rgba(15,23,42,.04);}` ,
    `.stat-label{display:block;color:#64748b;font-size:12px;margin-bottom:6px;text-transform:uppercase;letter-spacing:.04em;}` ,
    `.stat-card strong{font-size:24px;color:#0f172a;}` ,
    `.filters{display:grid;grid-template-columns:repeat(auto-fit,minmax(180px,1fr));gap:12px;margin-bottom:16px;}` ,
    `select,input{padding:10px 12px;border:1px solid #cbd5e1;border-radius:8px;font-size:14px;}` ,
    `.table-wrap{overflow:auto;}` ,
    `table{width:100%;border-collapse:collapse;}` ,
    `th,td{padding:12px 10px;border-bottom:1px solid #e2e8f0;text-align:left;}` ,
    `.student-cell{display:flex;flex-direction:column;gap:2px;}` ,
    `.student-cell span{font-size:12px;color:#64748b;}` ,
    `.pill{display:inline-block;padding:4px 8px;border-radius:999px;font-size:12px;font-weight:600;}` ,
    `.pill.pass{background:#dcfce7;color:#166534;}` ,
    `.pill.fail{background:#fee2e2;color:#991b1b;}` ,
    `.empty-state{text-align:center;padding:32px 16px;color:#64748b;}` ,
    `a{color:#2563eb;text-decoration:none;font-weight:600;}`
  ]
})
export class ResultListComponent implements OnInit {
  results: ResultModel[] = [];
  filteredResults: ResultModel[] = [];
  colleges: string[] = [];
  technologies: string[] = [];
  assessments: string[] = [];
  passRate = 0;
  averageScore = 0;

  filtersForm = new FormGroup({
    college: new FormControl('All'),
    technology: new FormControl('All'),
    assessment: new FormControl('All'),
    status: new FormControl('All'),
    search: new FormControl('')
  });

  constructor(private readonly resultService: ResultService, private readonly router: Router) {}

  ngOnInit(): void {
    this.resultService.getResults().subscribe((results) => {
      this.results = results;
      this.filteredResults = results;
      this.colleges = [...new Set(results.map((result) => result.collegeName))];
      this.technologies = [...new Set(results.map((result) => result.technology))];
      this.assessments = [...new Set(results.map((result) => result.assessmentName))];
      this.computeSummary();
    });

    this.filtersForm.valueChanges.subscribe(() => this.applyFilters());
  }

  private applyFilters(): void {
    const filters = this.filtersForm.getRawValue();
    const search = filters.search?.trim().toLowerCase() ?? '';
    this.filteredResults = this.results.filter((result) => {
      const matchesCollege = !filters.college || filters.college === 'All' || result.collegeName === filters.college;
      const matchesTechnology = !filters.technology || filters.technology === 'All' || result.technology === filters.technology;
      const matchesAssessment = !filters.assessment || filters.assessment === 'All' || result.assessmentName === filters.assessment;
      const matchesStatus = !filters.status || filters.status === 'All' || result.status === filters.status;
      const matchesSearch = !search || `${result.studentName} ${result.hallTicket} ${result.collegeName}`.toLowerCase().includes(search);
      return matchesCollege && matchesTechnology && matchesAssessment && matchesStatus && matchesSearch;
    });
  }

  private computeSummary(): void {
    if (!this.results.length) {
      this.passRate = 0;
      this.averageScore = 0;
      return;
    }
    const passed = this.results.filter((result) => result.status === 'PASS').length;
    this.passRate = Math.round((passed / this.results.length) * 100);
    this.averageScore = Math.round(this.results.reduce((sum, result) => sum + result.percentage, 0) / this.results.length);
  }
}
