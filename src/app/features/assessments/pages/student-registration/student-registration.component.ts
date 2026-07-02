import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AbstractControl, FormBuilder, FormGroup, ReactiveFormsModule, ValidationErrors, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { AssessmentLinkService } from '../../services/assessment-link.service';
import { AssessmentLink } from '../../models/assessment-link.model';
import { StudentService } from '../../services/student.service';
import { Student } from '../../models/student.model';
import { normalizeAssessmentCode } from '../../utils/assessment-route.util';

@Component({
  selector: 'app-student-registration',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  templateUrl: './student-registration.component.html',
  styleUrls: ['./student-registration.component.scss']
})
export class StudentRegistrationComponent implements OnInit {
  registrationForm: FormGroup;
  linkData: AssessmentLink | null = null;
  submitted = false;
  readonly yearOptions = ['1st Year', '2nd Year', '3rd Year', 'Final Year'];

  constructor(
    private readonly fb: FormBuilder,
    private readonly route: ActivatedRoute,
    private readonly router: Router,
    private readonly assessmentLinkService: AssessmentLinkService,
    private readonly studentService: StudentService
  ) {
    this.registrationForm = this.fb.group({
      fullName: ['', [Validators.required, Validators.minLength(3)]],
      hallTicketNumber: ['', Validators.required],
      mobileNumber: ['', [Validators.required, this.mobileValidator]],
      email: ['', [Validators.required, Validators.email]],
      college: ['', Validators.required],
      branch: ['', Validators.required],
      year: ['', Validators.required],
      agreedToInstructions: [false, Validators.requiredTrue]
    });
  }

  ngOnInit(): void {
    const assessmentCode = this.route.snapshot.paramMap.get('assessmentCode') ?? '';

    this.assessmentLinkService.getLinks().subscribe((links) => {
      this.linkData = links.find((link) => normalizeAssessmentCode(link.assessmentCode) === normalizeAssessmentCode(assessmentCode)) ?? null;
    });
  }

  getFieldError(controlName: string): string | null {
    const control = this.registrationForm.get(controlName);
    if (!control || (!control.invalid || (!this.submitted && !control.touched))) {
      return null;
    }

    if (control.hasError('required')) {
      return `${this.getLabel(controlName)} is required.`;
    }

    if (controlName === 'fullName' && control.hasError('minlength')) {
      return 'Full name must be at least 3 characters.';
    }

    if (controlName === 'mobileNumber' && control.hasError('invalidMobile')) {
      return 'Mobile number must contain exactly 10 digits.';
    }

    if (controlName === 'email' && control.hasError('email')) {
      return 'Please enter a valid email address.';
    }

    return null;
  }

  shouldShowError(controlName: string): boolean {
    const control = this.registrationForm.get(controlName);
    return !!control && (this.submitted || control.touched) && control.invalid;
  }

  continue(): void {
    this.submitted = true;
    this.registrationForm.markAllAsTouched();

    if (this.registrationForm.invalid || !this.linkData) {
      return;
    }

    const formValue = this.registrationForm.getRawValue();
    const student: Student = {
      id: Date.now(),
      fullName: formValue.fullName.trim(),
      hallTicketNumber: formValue.hallTicketNumber.trim(),
      mobileNumber: formValue.mobileNumber.trim(),
      email: formValue.email.trim(),
      college: formValue.college.trim(),
      branch: formValue.branch.trim(),
      year: formValue.year,
      agreedToInstructions: true,
      assessmentCode: this.linkData.assessmentCode,
      registeredAt: new Date().toISOString()
    };

    this.studentService.addStudent(student);
    this.router.navigate(['/test/instructions', normalizeAssessmentCode(this.linkData.assessmentCode)]);
  }

  private mobileValidator(control: AbstractControl): ValidationErrors | null {
    const value = (control.value ?? '').toString().trim();
    if (!value) {
      return null;
    }

    if (!/^\d{10}$/.test(value) || !/^[6-9]/.test(value)) {
      return { invalidMobile: true };
    }

    return null;
  }

  private getLabel(controlName: string): string {
    const labels: Record<string, string> = {
      fullName: 'Full Name',
      hallTicketNumber: 'Hall Ticket Number',
      mobileNumber: 'Mobile Number',
      email: 'Email',
      college: 'College',
      branch: 'Branch',
      year: 'Year',
      agreedToInstructions: 'Assessment agreement'
    };

    return labels[controlName] ?? 'This field';
  }
}
