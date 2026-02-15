import { Component, signal, computed, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { MatTableModule } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatMenuModule } from '@angular/material/menu';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatTooltipModule } from '@angular/material/tooltip';
import { TrainerService } from '../../../../core/services/trainer.service';
import { TrainerStudent } from '../../../../core/models/trainer.models';

@Component({
  selector: 'app-trainer-students',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    FormsModule,
    MatTableModule,
    MatButtonModule,
    MatIconModule,
    MatMenuModule,
    MatInputModule,
    MatSelectModule,
    MatProgressSpinnerModule,
    MatTooltipModule
  ],
  templateUrl: './students.component.html',
  styleUrls: ['./students.component.scss']
})
export class TrainerStudentsComponent implements OnInit {
  private trainerService = inject(TrainerService);

  allStudents = signal<TrainerStudent[]>([]);
  searchQuery = signal('');
  selectedCourseId = signal<string>('all');
  isLoading = signal(true);

  displayedColumns = ['avatar', 'info', 'courses', 'progress', 'lastActive', 'actions'];

  // Mock courses list for filter - normally fetched from service
  coursesList = [
    { id: 'tc1', title: 'Advanced UI Design Patterns' },
    { id: 'tc2', title: 'Next.js 14 Masterclass' }
  ];

  filteredStudents = computed(() => {
    const students = this.allStudents();
    const query = this.searchQuery().toLowerCase();
    const courseId = this.selectedCourseId();

    return students.filter(student => {
      const matchesSearch = student.name.toLowerCase().includes(query) ||
        student.email.toLowerCase().includes(query);
      const matchesCourse = courseId === 'all' || student.enrolledCourses.includes(courseId);

      return matchesSearch && matchesCourse;
    });
  });

  ngOnInit() {
    this.loadStudents();
  }

  loadStudents() {
    this.isLoading.set(true);
    this.trainerService.getStudents().subscribe({
      next: (students) => {
        this.allStudents.set(students);
        this.isLoading.set(false);
      },
      error: (err) => {
        console.error(err);
        this.isLoading.set(false);
      }
    });
  }

  viewProfile(student: TrainerStudent) {
    console.log('View profile:', student.id);
  }

  sendMessage(student: TrainerStudent) {
    console.log('Message student:', student.id);
  }

  exportList() {
    console.log('Exporting student list...');
  }
}
