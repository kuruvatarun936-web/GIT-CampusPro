export interface College {
  id: number;
  collegeCode: string;
  collegeName: string;
  university: string;
  collegeType: string;

  address: string;
  city: string;
  district: string;
  state: string;
  pincode: string;

  principalName: string;
  tpoName: string;
  coordinatorName: string;

  mobile: string;
  email: string;
  website: string;

  totalStudents: number;

  status: 'Active' | 'Inactive';

  createdDate: string;
  updatedDate: string;
  
// Additional fields for tracking
  lastVisitDate: string;
  nextFollowUpDate: string;
  assessmentScheduled: boolean;
  remarks: string;
}