import { Component, signal, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { CommonModule } from '@angular/common';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatCardModule } from '@angular/material/card';
import { MatListModule } from '@angular/material/list';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { RouterLink } from '@angular/router';
import { AuthService } from '../../../../core/services/auth.service';
import { StatCardComponent } from '../../../../shared/components/stat-card/stat-card.component';
import { WelcomeHeaderComponent } from '../../../../shared/components/welcome-header/welcome-header.component';

interface EnrolledCourse {
  id: string;
  title: string;
  category: string;
  thumbnail: string;
  chaptersCompleted: number;
  totalChapters: number;
  progressPercentage: number;
  instructor: string;
}

interface Activity {
  id: string;
  type: 'enrollment' | 'completion' | 'certificate' | 'achievement';
  title: string;
  description: string;
  timestamp: Date;
  icon: string;
}

@Component({
  selector: 'app-learner-dashboard',
  standalone: true,
  imports: [
    CommonModule,
    RouterLink,
    MatButtonModule,
    MatIconModule,
    MatCardModule,
    MatListModule,
    MatProgressBarModule,
    StatCardComponent,
    WelcomeHeaderComponent
  ],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.scss'
})
export class LearnerDashboardComponent {
  private authService = inject(AuthService);
  currentUser = toSignal(this.authService.currentUser$);

  enrolledCourses = signal<EnrolledCourse[]>([
    {
      id: '1',
      title: 'Angular 18: The Complete Guide',
      category: 'Development',
      thumbnail: 'https://via.placeholder.com/300x200/4F46E5/FFFFFF?text=Angular+18',
      chaptersCompleted: 4,
      totalChapters: 20,
      progressPercentage: 20,
      instructor: 'Maximilian Schwarzmüller'
    },
    {
      id: '2',
      title: 'Spring Boot Microservices',
      category: 'Backend',
      thumbnail: 'https://via.placeholder.com/300x200/10B981/FFFFFF?text=Spring+Boot',
      chaptersCompleted: 12,
      totalChapters: 15,
      progressPercentage: 80,
      instructor: 'Ranga Karanam'
    },
    {
      id: '3',
      title: 'React Advanced Patterns',
      category: 'Development',
      thumbnail: 'https://via.placeholder.com/300x200/F59E0B/FFFFFF?text=React',
      chaptersCompleted: 8,
      totalChapters: 12,
      progressPercentage: 67,
      instructor: 'Kent C. Dodds'
    }
  ]);

  recentActivity = signal<Activity[]>([
    {
      id: '1',
      type: 'completion',
      title: 'Chapter Completed',
      description: 'Completed "Advanced RxJS Operators" in Angular 18 course',
      timestamp: new Date('2026-02-11T14:30:00'),
      icon: 'check_circle'
    },
    {
      id: '2',
      type: 'enrollment',
      title: 'New Enrollment',
      description: 'Enrolled in "Spring Boot Microservices"',
      timestamp: new Date('2026-02-10T09:15:00'),
      icon: 'school'
    },
    {
      id: '3',
      type: 'certificate',
      title: 'Certificate Earned',
      description: 'Earned certificate for "TypeScript Fundamentals"',
      timestamp: new Date('2026-02-09T16:45:00'),
      icon: 'workspace_premium'
    },
    {
      id: '4',
      type: 'achievement',
      title: 'Achievement Unlocked',
      description: 'Completed 5 courses this month!',
      timestamp: new Date('2026-02-08T11:20:00'),
      icon: 'emoji_events'
    }
  ]);

  // Stats
  totalCourses = signal(3);
  overallProgress = signal(67);
  certificatesEarned = signal(12);
  hoursLearned = signal(48);
}
