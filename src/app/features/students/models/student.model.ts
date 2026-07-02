export interface Student {
  id: number;
  studentId: string;

  fullName: string;
  hallTicket: string;

  mobile: string;
  email: string;

  college: string;
  branch: string;
  year: string;

  technology: string;

  status: 'Active' | 'Inactive';

  assessmentCount: number;

  completedAssessments: number;

  averageScore: number;

  createdDate: string;
}