export interface AssessmentLink {
  id: number;
  assessmentCode: string;
  assessmentName: string;
  college: string;
  technology: string;
  startDate: string;
  endDate: string;
  duration: string;
  published: boolean;
  assessmentUrl: string;
  accessCode: string;
  allowMultipleAttempts: boolean;
  randomQuestions: boolean;
}
