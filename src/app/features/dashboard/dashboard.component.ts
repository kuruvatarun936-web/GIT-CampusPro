import { CommonModule } from '@angular/common';
import { Component, ElementRef, OnDestroy, OnInit, ViewChild, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { Chart, ChartConfiguration, registerables } from 'chart.js';
import { LoaderComponent } from '../../shared/components/loader/loader.component';
import { PageHeaderComponent } from '../../shared/components/page-header/page-header.component';
import { StatCardComponent } from '../../shared/components/stat-card/stat-card.component';
import { DataCardComponent } from '../../shared/components/data-card/data-card.component';
import { ChartCardComponent } from '../../shared/components/chart-card/chart-card.component';
import { AuthService } from '../../core/services/auth.service';

interface SummaryItem { label: string; value: number | string; icon: string; trend: string; }
interface ActivityItem { title: string; meta: string; type: string; }
interface DriveItem { company: string; date: string; location: string; }
interface RegistrationItem { name: string; course: string; time: string; }
interface AssessmentItem { name: string; status: string; score: string; }
interface DashboardData {
  summary: SummaryItem[];
  activities: ActivityItem[];
  upcomingDrives: DriveItem[];
  registrations: RegistrationItem[];
  assessments: AssessmentItem[];
}

Chart.register(...registerables);

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, RouterLink, LoaderComponent, PageHeaderComponent, StatCardComponent, DataCardComponent, ChartCardComponent],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.scss'
})
export class DashboardComponent implements OnInit, OnDestroy {
  @ViewChild('growthChart') growthChart!: ElementRef<HTMLCanvasElement>;
  @ViewChild('assessmentChart') assessmentChart!: ElementRef<HTMLCanvasElement>;
  @ViewChild('placementChart') placementChart!: ElementRef<HTMLCanvasElement>;

  readonly dashboard = signal<DashboardData | null>(null);
  readonly isLoading = signal(true);
  private charts: Chart[] = [];

  constructor(
    private readonly http: HttpClient,
    private readonly auth: AuthService
  ) {}

  ngOnInit(): void {
    this.http.get<DashboardData>('assets/mock-data/dashboard.json').subscribe({
      next: (data) => {
        this.dashboard.set(data);
        this.isLoading.set(false);
        window.setTimeout(() => this.renderCharts(), 0);
      },
      error: () => {
        this.isLoading.set(false);
      }
    });
  }

  ngOnDestroy(): void {
    this.charts.forEach((chart) => chart.destroy());
  }

  getGreeting(): string {
    const hour = new Date().getHours();
    if (hour < 12) {
      return 'Good morning';
    }

    if (hour < 18) {
      return 'Good afternoon';
    }

    return 'Good evening';
  }

  getCurrentDate(): string {
    return new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' });
  }

  getCurrentTime(): string {
    return new Date().toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' });
  }

  getCurrentUserName(): string {
    return this.auth.getCurrentUser()?.fullName ?? 'Admin';
  }

  private renderCharts(): void {
    this.charts.forEach((chart) => chart.destroy());
    this.charts = [];

    this.renderGrowthChart();
    this.renderAssessmentChart();
    this.renderPlacementChart();
  }

  private renderGrowthChart(): void {
    if (!this.growthChart?.nativeElement) {
      return;
    }

    const config: ChartConfiguration = {
      type: 'line',
      data: {
        labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul'],
        datasets: [{
          label: 'Student Growth',
          data: [120, 180, 260, 320, 410, 470, 560],
          borderColor: '#3767ff',
          backgroundColor: 'rgba(55, 103, 255, 0.15)',
          fill: true,
          tension: 0.35
        }]
      },
      options: { responsive: true, maintainAspectRatio: false }
    };

    this.charts.push(new Chart(this.growthChart.nativeElement, config));
  }

  private renderAssessmentChart(): void {
    if (!this.assessmentChart?.nativeElement) {
      return;
    }

    const config: ChartConfiguration = {
      type: 'bar',
      data: {
        labels: ['Math', 'Analytical', 'Communication', 'Coding'],
        datasets: [{
          label: 'Average Score',
          data: [82, 76, 88, 91],
          backgroundColor: ['#3767ff', '#11b8c7', '#65a3ff', '#2bd9d9']
        }]
      },
      options: { responsive: true, maintainAspectRatio: false }
    };

    this.charts.push(new Chart(this.assessmentChart.nativeElement, config));
  }

  private renderPlacementChart(): void {
    if (!this.placementChart?.nativeElement) {
      return;
    }

    const config: ChartConfiguration = {
      type: 'doughnut',
      data: {
        labels: ['Placed', 'In Process', 'Pending'],
        datasets: [{
          data: [68, 22, 10],
          backgroundColor: ['#3767ff', '#11b8c7', '#8292a6']
        }]
      },
      options: { responsive: true, maintainAspectRatio: false }
    };

    this.charts.push(new Chart(this.placementChart.nativeElement, config));
  }
}
