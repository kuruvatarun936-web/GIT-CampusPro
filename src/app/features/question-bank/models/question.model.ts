export interface Question {
  id: number;
  technology: string;
  category: string;
  difficulty: 'Easy' | 'Medium' | 'Hard';
  question: string;
  optionA: string;
  optionB: string;
  optionC: string;
  optionD: string;
  correctAnswer: 'A' | 'B' | 'C' | 'D';
  explanation: string;
  marks: number;
  status: 'Active' | 'Inactive';
  createdDate: string;
}
