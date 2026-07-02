import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { CollegeService } from '../../services/college.service';
import { College } from '../../models/college.model';

@Component({
  selector: 'app-college-list',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './college-list.component.html',
  styleUrls: ['./college-list.component.scss']
})
export class CollegeListComponent implements OnInit {

  colleges: College[] = [];
  filteredColleges: College[] = [];

  searchText: string = '';
  selectedState: string = '';
  selectedUniversity: string = '';
  selectedStatus: string = '';

  constructor(private collegeService: CollegeService) {}

  ngOnInit(): void {

    this.collegeService.getColleges().subscribe({

      next: (response) => {

        this.colleges = response;

        // IMPORTANT
        this.filteredColleges = response;

        console.log("College Data Loaded");

        console.table(this.colleges);

      },

      error: (error) => {

        console.error(error);

      }

    });

  }

searchCollege(): void {

  this.filteredColleges = this.colleges.filter(college => {

    const matchesSearch =
      college.collegeName.toLowerCase().includes(this.searchText.toLowerCase()) ||
      college.collegeCode.toLowerCase().includes(this.searchText.toLowerCase()) ||
      college.city.toLowerCase().includes(this.searchText.toLowerCase());

    const matchesState =
      !this.selectedState ||
      college.state === this.selectedState;

    const matchesUniversity =
      !this.selectedUniversity ||
      college.university === this.selectedUniversity;

    const matchesStatus =
      !this.selectedStatus ||
      college.status === this.selectedStatus;

    return matchesSearch &&
           matchesState &&
           matchesUniversity &&
           matchesStatus;

  });

}

}