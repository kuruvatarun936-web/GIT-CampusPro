export interface ResultModel {
  id: number;
  studentName: string;
  hallTicket: string;
  collegeName: string;
  assessmentName: string;
  technology: string;
  score: number;
  totalMarks: number;
  percentage: number;
  correctAnswers: number;
  wrongAnswers: number;
  unanswered: number;
  timeTaken: string;
  submittedAt: string;
  status: 'PASS' | 'FAIL';
  rank: number;
}
