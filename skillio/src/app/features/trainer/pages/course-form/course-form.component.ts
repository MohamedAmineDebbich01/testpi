import { Component, OnInit, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatIconModule } from '@angular/material/icon';
import { MatStepperModule } from '@angular/material/stepper';
import { MatChipsModule } from '@angular/material/chips';
import { MatDividerModule } from '@angular/material/divider';
import { StatCardComponent } from '../../../../shared/components/stat-card/stat-card.component';

@Component({
  selector: 'app-course-form',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    RouterLink,
    MatButtonModule,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatIconModule,
    MatStepperModule,
    MatChipsModule,
    MatDividerModule
  ],
  templateUrl: './course-form.component.html',
  styleUrl: './course-form.component.scss'
})
export class TrainerCourseFormComponent implements OnInit {
  private fb = inject(FormBuilder);
  private router = inject(Router);

  courseForm!: FormGroup;
  isLinear = false;

  categories = ['Development', 'Design', 'Business', 'Marketing', 'Data Science'];
  levels = ['Beginner', 'Intermediate', 'Advanced'];

  ngOnInit() {
    this.courseForm = this.fb.group({
      basicInfo: this.fb.group({
        title: ['', [Validators.required, Validators.minLength(10)]],
        subtitle: ['', Validators.required],
        category: ['', Validators.required],
        level: ['', Validators.required],
        description: ['', Validators.required]
      }),
      pricing: this.fb.group({
        price: ['', Validators.required],
        discountPrice: [''],
        currency: ['USD']
      }),
      content: this.fb.group({
        welcomeMessage: [''],
        congratulationsMessage: ['']
      })
    });
  }

  onSubmit() {
    if (this.courseForm.valid) {
      console.log('Course Data:', this.courseForm.value);
      // Simulate save
      alert('Course saved successfully!');
      this.router.navigate(['/trainer/courses']);
    }
  }
}
