import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatSelectModule } from '@angular/material/select';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { FormsModule } from '@angular/forms';
import { BaseChartDirective } from 'ng2-charts';
import { ChartConfiguration, ChartType, ChartData } from 'chart.js';
import { StatCardComponent } from '../../../../shared/components/stat-card/stat-card.component';

@Component({
  selector: 'app-reports-analytics',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    MatCardModule,
    MatIconModule,
    MatButtonModule,
    MatSelectModule,
    MatFormFieldModule,
    MatDatepickerModule,
    MatNativeDateModule,
    BaseChartDirective,
    StatCardComponent
  ],
  templateUrl: './reports-analytics.component.html',
  styleUrl: './reports-analytics.component.scss'
})
export class ReportsAnalyticsComponent {
  timeRanges = ['Last 7 Days', 'Last 30 Days', 'This Year', 'All Time'];
  selectedRange = signal('Last 30 Days');

  // KPI Stats
  totalEnrollments = signal(8450);
  revenueCurrentMonth = signal(125400);
  completionRate = signal(68);
  activeEngagement = signal(82);

  // Top Performing Courses
  topCourses = signal([
    { name: 'Angular Masterclass', enrolled: 1250, revenue: 124000, growth: 12 },
    { name: 'Python for Data Science', enrolled: 980, revenue: 97500, growth: 8 },
    { name: 'UX Design Fundamentals', enrolled: 850, revenue: 84300, growth: 15 },
    { name: 'React Native Basics', enrolled: 720, revenue: 71000, growth: -2 },
    { name: 'Digital Marketing 101', enrolled: 640, revenue: 63800, growth: 5 }
  ]);

  // Line Chart: Monthly Revenue
  public lineChartData: ChartConfiguration['data'] = {
    datasets: [
      {
        data: [45000, 52000, 48000, 61000, 75000, 82000, 95000, 110000, 105000, 118000, 125000, 132000],
        label: 'Monthly Revenue ($)',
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
        padding: 12,
        cornerRadius: 8
      }
    },
    scales: {
      y: {
        grid: { color: '#F3F4F6' },
        border: { display: false },
        ticks: { callback: (value) => '$' + (value as number / 1000) + 'k' }
      },
      x: {
        grid: { display: false },
        border: { display: false }
      }
    }
  };

  // Bar Chart: Enrollment by Category
  public barChartData: ChartData<'bar'> = {
    labels: ['Development', 'Design', 'Business', 'Marketing', 'Personal Dev'],
    datasets: [
      {
        data: [2500, 1800, 1200, 950, 700],
        label: 'Enrollments',
        backgroundColor: [
          '#4F46E5',
          '#10B981',
          '#F59E0B',
          '#EC4899',
          '#8B5CF6'
        ],
        borderRadius: 8
      }
    ]
  };

  public barChartOptions: ChartConfiguration['options'] = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false }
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

  // Pie Chart: Device Distribution
  public pieChartData: ChartData<'pie'> = {
    labels: ['Desktop', 'Mobile', 'Tablet'],
    datasets: [{
      data: [65, 25, 10],
      backgroundColor: ['#4F46E5', '#10B981', '#F59E0B']
    }]
  };

  public pieChartOptions: ChartConfiguration['options'] = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { position: 'bottom' }
    }
  };

  exportData() {
    console.log('Exporting analytics data as CSV...');
    // In real app, this would trigger a download
  }
}
