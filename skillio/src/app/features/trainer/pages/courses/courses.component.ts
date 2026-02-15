import { Component, signal, computed, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { MatTableModule } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatMenuModule } from '@angular/material/menu';
import { MatChipsModule } from '@angular/material/chips';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatDividerModule } from '@angular/material/divider';
import { TrainerService } from '../../../../core/services/trainer.service';
import { TrainerCourse } from '../../../../core/models/trainer.models';

@Component({
  selector: 'app-trainer-courses',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    RouterModule,
    MatTableModule,
    MatButtonModule,
    MatIconModule,
    MatMenuModule,
    MatChipsModule,
    MatInputModule,
    MatSelectModule,
    MatProgressSpinnerModule,
    MatDividerModule
  ],
  templateUrl: './courses.component.html',
  styleUrls: ['./courses.component.scss']
})
export class TrainerCoursesComponent implements OnInit {
  private trainerService = inject(TrainerService);
  private router = inject(Router);

  allCourses = signal<TrainerCourse[]>([]);
  searchQuery = signal('');
  statusFilter = signal<string>('All');
  isLoading = signal(true);

  displayedColumns = ['thumbnail', 'title', 'category', 'enrolled', 'progress', 'status', 'updated', 'actions'];

  statusOptions = ['All', 'Active', 'Draft', 'Archived'];

  // Computed filtered courses
  filteredCourses = computed(() => {
    const courses = this.allCourses();
    const query = this.searchQuery().toLowerCase();
    const status = this.statusFilter();

    return courses.filter(course => {
      const matchesSearch = course.title.toLowerCase().includes(query) ||
        course.category.toLowerCase().includes(query);
      const matchesStatus = status === 'All' || course.status === status;
      return matchesSearch && matchesStatus;
    });
  });

  // Stats
  stats = computed(() => ({
    total: this.allCourses().length,
    active: this.allCourses().filter(c => c.status === 'Active').length,
    draft: this.allCourses().filter(c => c.status === 'Draft').length,
    archived: this.allCourses().filter(c => c.status === 'Archived').length,
    totalEnrollments: this.allCourses().reduce((sum, c) => sum + c.enrolledCount, 0)
  }));

  ngOnInit() {
    this.loadCourses();
  }

  loadCourses() {
    this.isLoading.set(true);
    // Use TrainerService instead of creating a new one
    this.trainerService.getTrainerCourses().subscribe({
      next: (courses) => {
        // Map any missing properties if needed, or update the model
        // Assuming TrainerService returns compatible objects based on earlier analysis
        this.allCourses.set(courses);
        this.isLoading.set(false);
      },
      error: (err) => {
        console.error('Error loading courses:', err);
        this.isLoading.set(false);
      }
    });
  }

  createNewCourse() {
    this.router.navigate(['/trainer/courses/new']);
  }

  editCourse(course: TrainerCourse) {
    this.router.navigate(['/trainer/courses', course.id, 'edit']);
  }

  viewDetails(course: TrainerCourse) {
    this.router.navigate(['/trainer/courses', course.id, 'details']);
  }

  duplicateCourse(course: TrainerCourse) {
    if (confirm(`Duplicate "${course.title}"?`)) {
      console.log('Duplicating course:', course.id);
    }
  }

  archiveCourse(course: TrainerCourse) {
    if (confirm(`Archive "${course.title}"?`)) {
      console.log('Archiving course:', course.id);
    }
  }

  deleteCourse(course: TrainerCourse) {
    if (confirm(`Delete "${course.title}"? This action cannot be undone.`)) {
      console.log('Deleting course:', course.id);
    }
  }

  getStatusColor(status: string): string {
    switch (status) {
      case 'Active': return 'primary'; // material color
      case 'Draft': return 'accent';
      case 'Archived': return 'warn';
      default: return '';
    }
  }
}
