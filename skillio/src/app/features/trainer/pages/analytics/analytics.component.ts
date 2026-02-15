import { Component, signal, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatTooltipModule } from '@angular/material/tooltip';
import { BaseChartDirective } from 'ng2-charts';
import { ChartConfiguration, ChartData, ChartType } from 'chart.js';
import { TrainerService } from '../../../../core/services/trainer.service';

@Component({
  selector: 'app-trainer-analytics',
  standalone: true,
  imports: [
    CommonModule,
    MatCardModule,
    MatButtonModule,
    MatIconModule,
    MatTooltipModule,
    BaseChartDirective
  ],
  templateUrl: './analytics.component.html',
  styleUrls: ['./analytics.component.scss']
})
export class TrainerAnalyticsComponent implements OnInit {
  private trainerService = inject(TrainerService);

  // Stats
  totalEnrollments = signal(1250);
  activeStudents = signal(850);
  completionRate = signal(78);
  avgRating = signal(4.8);

  // Line Chart (Enrollments)
  public lineChartData: ChartConfiguration['data'] = {
    datasets: [
      {
        data: [65, 59, 80, 81, 56, 55, 40],
        label: 'New Enrollments',
        backgroundColor: 'rgba(79, 70, 229, 0.2)',
        borderColor: '#4F46E5',
        pointBackgroundColor: '#4F46E5',
        pointBorderColor: '#fff',
        pointHoverBackgroundColor: '#fff',
        pointHoverBorderColor: '#4F46E5',
        fill: 'origin',
      }
    ],
    labels: ['January', 'February', 'March', 'April', 'May', 'June', 'July']
  };

  public lineChartOptions: ChartConfiguration['options'] = {
    elements: {
      line: {
        tension: 0.4
      }
    },
    scales: {
      // open to customization
    },
    plugins: {
      legend: { display: true },
    }
  };

  public lineChartType: ChartType = 'line';


  // Bar Chart (Course Completion)
  public barChartData: ChartData<'bar'> = {
    labels: ['React Basics', 'Adv. Angular', 'Node.js', 'UI Design', 'Python'],
    datasets: [
      { data: [65, 59, 80, 81, 56], label: 'Completion Rate (%)', backgroundColor: '#10B981' }
    ]
  };

  public barChartOptions: ChartConfiguration['options'] = {
    responsive: true,
    scales: {
      x: {},
      y: {
        min: 0,
        max: 100
      }
    },
    plugins: {
      legend: {
        display: true,
      }
    }
  };
  public barChartType: ChartType = 'bar';

  // Heatmap Data (Mock)
  heatmapData = Array.from({ length: 7 }, (_, dayIndex) =>
    Array.from({ length: 24 }, (_, hourIndex) => ({
      day: dayIndex,
      hour: hourIndex,
      value: Math.floor(Math.random() * 10)
    }))
  );

  days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  hours = [0, 6, 12, 18]; // Labels for axis

  ngOnInit() {
    this.loadAnalytics();
  }

  loadAnalytics() {
    // In real app, fetch data from service
    this.trainerService.getTrainerStats().subscribe(stats => {
      // update signals if needed
    });
  }

  getHeatmapColor(value: number): string {
    if (value > 8) return '#4F46E5'; // High
    if (value > 5) return '#818CF8'; // Med
    if (value > 2) return '#C7D2FE'; // Low
    return '#EEF2FF'; // None
  }
}
