import { Component, signal, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { RouterLink } from '@angular/router';
import { AuthService } from '../../../../core/services/auth.service';
import { StatCardComponent } from '../../../../shared/components/stat-card/stat-card.component';
import { WelcomeHeaderComponent } from '../../../../shared/components/welcome-header/welcome-header.component';
import { BaseChartDirective } from 'ng2-charts';
import { ChartConfiguration, ChartType } from 'chart.js';

interface PlatformStats {
  totalUsers: number;
  usersGrowth: number;
  activeCourses: number;
  coursesGrowth: number;
  recentEnrollments: number;
  enrollmentsGrowth: number;
  totalRevenue: number;
  revenueGrowth: number;
}

interface RecentActivity {
  id: string;
  type: 'enrollment' | 'blog' | 'milestone' | 'support';
  message: string;
  timestamp: Date;
  user: string;
  icon: string;
}

@Component({
  selector: 'app-admin-dashboard',
  standalone: true,
  imports: [
    CommonModule,
    MatCardModule,
    MatIconModule,
    MatButtonModule,
    RouterLink,
    StatCardComponent,
    WelcomeHeaderComponent,
    BaseChartDirective
  ],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.scss'
})
export class AdminDashboardComponent {
  private authService = inject(AuthService);
  currentUser = toSignal(this.authService.currentUser$);

  stats = signal<PlatformStats>({
    totalUsers: 12543,
    usersGrowth: 12.5,
    activeCourses: 856,
    coursesGrowth: 5.2,
    recentEnrollments: 342,
    enrollmentsGrowth: 8.7,
    totalRevenue: 452890,
    revenueGrowth: 15.3
  });

  recentActivities = signal<RecentActivity[]>([
    {
      id: '1',
      type: 'enrollment',
      message: 'enrolled in "Angular Masterclass"',
      timestamp: new Date(),
      user: 'Sarah J.',
      icon: 'person_add'
    },
    {
      id: '2',
      type: 'milestone',
      message: 'completed "Python Basics"',
      timestamp: new Date(Date.now() - 3600000),
      user: 'Mike T.',
      icon: 'stars'
    },
    {
      id: '3',
      type: 'support',
      message: 'opened a ticket #4521',
      timestamp: new Date(Date.now() - 7200000),
      user: 'Emily R.',
      icon: 'contact_support'
    },
    {
      id: '4',
      type: 'blog',
      message: 'commented on "Future of AI"',
      timestamp: new Date(Date.now() - 10800000),
      user: 'David B.',
      icon: 'article'
    }
  ]);

  // Chart Properties
  public lineChartData: ChartConfiguration['data'] = {
    datasets: [
      {
        data: [65, 59, 80, 81, 56, 55, 40, 70, 80, 90, 100, 110],
        label: 'Platform Growth',
        backgroundColor: 'rgba(79, 70, 229, 0.1)',
        borderColor: '#4F46E5',
        pointBackgroundColor: '#4F46E5',
        pointBorderColor: '#fff',
        pointHoverBackgroundColor: '#fff',
        pointHoverBorderColor: '#4F46E5',
        fill: 'origin',
        tension: 0.4
      }
    ],
    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
  };

  public lineChartOptions: ChartConfiguration['options'] = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false },
      tooltip: {
        mode: 'index',
        intersect: false,
        backgroundColor: '#111827',
        titleColor: '#fff',
        bodyColor: '#fff',
        padding: 12,
        cornerRadius: 8
      }
    },
    scales: {
      y: {
        grid: { color: '#F3F4F6' },
        border: { display: false }
      },
      x: {
        grid: { display: false },
        border: { display: false }
      }
    }
  };

  public lineChartType: ChartType = 'line';
}
