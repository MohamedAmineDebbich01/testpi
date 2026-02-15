import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { delay } from 'rxjs/operators';
import { TrainerStats, TrainerCourse, StudentActivity, TrainerStudent } from '../models/trainer.models';

@Injectable({
  providedIn: 'root'
})
export class TrainerService {
  private mockStats: TrainerStats = {
    activeCourses: 12,
    coursesGrowth: 15,
    totalStudents: 1250,
    newStudents: 85,
    avgRating: 4.8,
    certificatesIssued: 450,
    certificatesThisMonth: 32
  };

  private mockCourses: TrainerCourse[] = [
    {
      id: 'tc1',
      title: 'Advanced UI Design Patterns',
      category: 'Design',
      thumbnail: 'https://images.unsplash.com/photo-1541462608141-ad43b4ed34df?auto=format&fit=crop&q=80&w=800',
      enrolledCount: 450,
      avgProgress: 68,
      lastUpdated: new Date('2026-02-10'),
      status: 'Active',
      rating: 4.9
    },
    {
      id: 'tc2',
      title: 'Next.js 14 Masterclass',
      category: 'Development',
      thumbnail: 'https://images.unsplash.com/photo-1618477247222-acbdb0e159b3?auto=format&fit=crop&q=80&w=800',
      enrolledCount: 800,
      avgProgress: 45,
      lastUpdated: new Date('2026-01-25'),
      status: 'Active',
      rating: 4.7
    }
  ];

  private mockActivities: StudentActivity[] = [
    {
      id: 'sa1',
      student: { name: 'Alice Smith', avatar: 'https://ui-avatars.com/api/?name=Alice+Smith' },
      action: 'earned_certificate',
      courseName: 'Advanced UI Design Patterns',
      timestamp: new Date()
    },
    {
      id: 'sa2',
      student: { name: 'Bob Wilson', avatar: 'https://ui-avatars.com/api/?name=Bob+Wilson' },
      action: 'enrolled',
      courseName: 'Next.js 14 Masterclass',
      timestamp: new Date(Date.now() - 3600000)
    }
  ];

  private mockStudents: TrainerStudent[] = [
    {
      id: 's1',
      name: 'Alice Smith',
      email: 'alice@example.com',
      avatar: 'https://ui-avatars.com/api/?name=Alice+Smith',
      enrolledCourses: ['tc1'],
      progress: 100,
      enrollmentDate: new Date('2024-01-15'),
      lastActivity: new Date('2024-02-12')
    },
    {
      id: 's2',
      name: 'Bob Wilson',
      email: 'bob@example.com',
      avatar: 'https://ui-avatars.com/api/?name=Bob+Wilson',
      enrolledCourses: ['tc2'],
      progress: 45,
      enrollmentDate: new Date('2024-02-01'),
      lastActivity: new Date('2024-02-11')
    },
    {
      id: 's3',
      name: 'Charlie Brown',
      email: 'charlie@example.com',
      avatar: 'https://ui-avatars.com/api/?name=Charlie+Brown',
      enrolledCourses: ['tc1'],
      progress: 12,
      enrollmentDate: new Date('2024-02-10'),
      lastActivity: new Date('2024-02-10')
    }
  ];

  constructor() { }

  getTrainerStats(): Observable<TrainerStats> {
    return of(this.mockStats).pipe(delay(500));
  }

  getTrainerCourses(): Observable<TrainerCourse[]> {
    return of(this.mockCourses).pipe(delay(500));
  }

  getStudentActivity(): Observable<StudentActivity[]> {
    return of(this.mockActivities).pipe(delay(500));
  }

  getStudents(): Observable<TrainerStudent[]> {
    return of(this.mockStudents).pipe(delay(500));
  }
}
