import { Component, OnInit, inject, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatTableModule } from '@angular/material/table';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { MatDividerModule } from '@angular/material/divider';
import { TrainerService } from '../../../../core/services/trainer.service';
import { AuthService } from '../../../../core/services/auth.service';
import { TrainerStats, TrainerCourse, StudentActivity } from '../../../../core/models/trainer.models';
import { StatCardComponent } from '../../../../shared/components/stat-card/stat-card.component';
import { WelcomeHeaderComponent } from '../../../../shared/components/welcome-header/welcome-header.component';

@Component({
  selector: 'app-trainer-dashboard',
  standalone: true,
  imports: [
    CommonModule,
    RouterLink,
    MatCardModule,
    MatButtonModule,
    MatIconModule,
    MatTableModule,
    MatProgressBarModule,
    MatDividerModule,
    StatCardComponent,
    WelcomeHeaderComponent
  ],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.scss'
})
export class TrainerDashboardComponent implements OnInit {
  private trainerService = inject(TrainerService);
  private authService = inject(AuthService);

  stats = signal<TrainerStats | undefined>(undefined);
  courses = signal<TrainerCourse[]>([]);
  activities = signal<StudentActivity[]>([]);
  isLoading = signal(true);
  currentUser = toSignal(this.authService.currentUser$);

  displayedColumns: string[] = ['title', 'enrolled', 'progress', 'status', 'actions'];

  ngOnInit(): void {
    this.refreshData();
  }

  refreshData(): void {
    this.isLoading.set(true);
    this.trainerService.getTrainerStats().subscribe(stats => this.stats.set(stats));
    this.trainerService.getTrainerCourses().subscribe(courses => this.courses.set(courses));
    this.trainerService.getStudentActivity().subscribe(activities => {
      this.activities.set(activities);
      this.isLoading.set(false);
    });
  }
}
