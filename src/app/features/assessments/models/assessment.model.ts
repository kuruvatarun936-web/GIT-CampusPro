export interface Assessment {
  id: number;
  assessmentCode: string;
  assessmentName: string;
  technology: string;
  college: string;
  duration: number;
  totalQuestions: number;
  passingMarks: number;
  negativeMarks: number;
  randomQuestions: boolean;
  startDate: string;
  endDate: string;
  status: 'Draft' | 'Scheduled' | 'Completed' | 'Cancelled';
  createdDate: string;
  description?: string;
}
