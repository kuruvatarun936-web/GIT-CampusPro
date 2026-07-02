import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { QuestionService } from '../../services/question.service';
import { Question } from '../../models/question.model';

@Component({
  selector: 'app-view-question',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './view-question.component.html',
  styleUrls: ['./view-question.component.scss']
})
export class ViewQuestionComponent implements OnInit {
  question: Question | null = null;

  constructor(
    private readonly route: ActivatedRoute,
    private readonly questionService: QuestionService
  ) {}

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.questionService.getQuestionById(id).subscribe((data) => {
      this.question = data ?? null;
    });
  }
}
