import { Routes } from '@angular/router';
import { authGuard } from './core/guards/auth.guard';
import { AdminLayoutComponent } from './shared/layouts/admin-layout/admin-layout.component';
import { AuthLayoutComponent } from './shared/layouts/auth-layout/auth-layout.component';
import { BlankLayoutComponent } from './shared/layouts/blank-layout/blank-layout.component';
import { CollegesComponent } from './features/colleges/colleges.component';
import { StudentsComponent } from './features/students/students.component';
import { QuestionBankComponent } from './features/question-bank/question-bank.component';
import { AssessmentsComponent } from './features/assessments/assessments.component';

const questionBankRoutes = [
  { path: '', loadComponent: () => import('./features/question-bank/pages/question-list/question-list.component').then((m) => m.QuestionListComponent) },
  { path: 'add', loadComponent: () => import('./features/question-bank/pages/add-question/add-question.component').then((m) => m.AddQuestionComponent) },
  { path: 'edit/:id', loadComponent: () => import('./features/question-bank/pages/edit-question/edit-question.component').then((m) => m.EditQuestionComponent) },
  { path: 'view/:id', loadComponent: () => import('./features/question-bank/pages/view-question/view-question.component').then((m) => m.ViewQuestionComponent) }
];

const assessmentRoutes = [
  { path: '', loadComponent: () => import('./features/assessments/pages/assessment-list/assessment-list.component').then((m) => m.AssessmentListComponent) },
  { path: 'create', loadComponent: () => import('./features/assessments/pages/create-assessment/create-assessment.component').then((m) => m.CreateAssessmentComponent) },
  { path: 'edit/:id', loadComponent: () => import('./features/assessments/pages/edit-assessment/edit-assessment.component').then((m) => m.EditAssessmentComponent) },
  { path: 'view/:id', loadComponent: () => import('./features/assessments/pages/view-assessment/view-assessment.component').then((m) => m.ViewAssessmentComponent) },
  { path: 'link/:id', loadComponent: () => import('./features/assessments/pages/assessment-link/assessment-link.component').then((m) => m.AssessmentLinkComponent) }
];
import { ScholarshipsComponent } from './features/scholarships/scholarships.component';
import { PlacementsComponent } from './features/placements/placements.component';
import { ReportsComponent } from './features/reports/reports.component';
import { SettingsComponent } from './features/settings/settings.component';

const studentRoutes = [
  {
    path: '',
    loadComponent: () =>
      import('./features/students/pages/student-list/student-list.component')
        .then(m => m.StudentListComponent)
  },
  {
    path: 'add',
    loadComponent: () =>
      import('./features/students/pages/add-student/add-student.component')
        .then(m => m.AddStudentComponent)
  },
  {
    path: 'edit/:id',
    loadComponent: () =>
      import('./features/students/pages/edit-student/edit-student.component')
        .then(m => m.EditStudentComponent)
  },
  {
    path: 'view/:id',
    loadComponent: () =>
      import('./features/students/pages/view-student/view-student.component')
        .then(m => m.ViewStudentComponent)
  }
];

export const routes: Routes = [
  {
    path: '',
    component: BlankLayoutComponent,
    children: [
      { path: '', redirectTo: 'login', pathMatch: 'full' },
      {
        path: 'login',
        component: AuthLayoutComponent,
        children: [{ path: '', loadComponent: () => import('./features/authentication/login.component').then((m) => m.LoginComponent) }]
      }
    ]
  },
  {
    path: '',
    component: AdminLayoutComponent,
    canActivateChild: [authGuard],
    children: [
      { path: 'dashboard', loadComponent: () => import('./features/dashboard/dashboard.component').then((m) => m.DashboardComponent) },
      {
   path: 'colleges',
   loadComponent: () =>
      import('./features/colleges/pages/college-list/college-list.component')
      .then(c => c.CollegeListComponent)
},
     {
  path: 'students',
  component: StudentsComponent,
  children: studentRoutes
},
      {
        path: 'question-bank',
        component: QuestionBankComponent,
        children: questionBankRoutes
      },
      {
        path: 'assessments',
        component: AssessmentsComponent,
        children: assessmentRoutes
      },
      { path: 'results', loadComponent: () => import('./features/dashboard/dashboard.component').then((m) => m.DashboardComponent) },
      { path: 'scholarships', component: ScholarshipsComponent },
      { path: 'placements', component: PlacementsComponent },
      { path: 'reports', component: ReportsComponent },
      { path: 'settings', component: SettingsComponent },
      { path: 'test/:assessmentCode', loadComponent: () => import('./features/assessments/pages/student-registration/student-registration.component').then((m) => m.StudentRegistrationComponent) },
      { path: 'test/instructions/:assessmentCode', loadComponent: () => import('./features/assessments/pages/student-instructions/student-instructions.component').then((m) => m.StudentInstructionsComponent) },
      { path: 'test/exam/:assessmentCode', loadComponent: () => import('./features/assessments/pages/student-exam/student-exam.component').then((m) => m.StudentExamComponent) },
      { path: 'test/result/:assessmentCode', loadComponent: () => import('./features/assessments/pages/student-result/student-result.component').then((m) => m.StudentResultComponent) },
      { path: '**', redirectTo: 'dashboard' }
    ]
  },
  
  
];
