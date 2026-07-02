export interface Student {
  id: number;
  fullName: string;
  hallTicketNumber: string;
  mobileNumber: string;
  email: string;
  college: string;
  branch: string;
  year: string;
  agreedToInstructions: boolean;
  assessmentCode: string;
  registeredAt: string;
}

export interface StudentQuestion {
  id: number;
  technology: string;
  question: string;
  optionA: string;
  optionB: string;
  optionC: string;
  optionD: string;
  correctAnswer: string;
  marks: number;
  negativeMarks: number;
}

export interface StudentResult {
  id: number;
  assessmentCode: string;
  studentName: string;
  assessmentName: string;
  technology: string;
  score: number;
  correctAnswers: number;
  wrongAnswers: number;
  unanswered: number;
  percentage: number;
  passed: boolean;
  timeTaken: string;
  submittedAt: string;
}
