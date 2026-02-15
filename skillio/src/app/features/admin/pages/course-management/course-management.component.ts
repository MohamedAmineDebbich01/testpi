import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatTableModule } from '@angular/material/table';
import { MatPaginatorModule } from '@angular/material/paginator';
import { MatSortModule } from '@angular/material/sort';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatMenuModule } from '@angular/material/menu';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatChipsModule } from '@angular/material/chips';

interface AdminCourse {
  id: string;
  title: string;
  category: string;
  instructor: string;
  status: 'Published' | 'Draft' | 'Archived';
  enrollments: number;
  lastUpdated: Date;
}

@Component({
  selector: 'app-course-management',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    MatTableModule,
    MatPaginatorModule,
    MatSortModule,
    MatButtonModule,
    MatIconModule,
    MatMenuModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatChipsModule
  ],
  templateUrl: './course-management.component.html',
  styleUrl: './course-management.component.scss'
})
export class CourseManagementComponent {
  displayedColumns: string[] = ['title', 'category', 'instructor', 'status', 'enrollments', 'lastUpdated', 'actions'];

  courses: AdminCourse[] = [
    {
      id: '1',
      title: 'Angular Masterclass',
      category: 'Development',
      instructor: 'John Doe',
      status: 'Published',
      enrollments: 1200,
      lastUpdated: new Date()
    },
    {
      id: '2',
      title: 'Advanced CSS Animation',
      category: 'Design',
      instructor: 'Jane Smith',
      status: 'Draft',
      enrollments: 0,
      lastUpdated: new Date(Date.now() - 86400000)
    },
    {
      id: '3',
      title: 'Python for Beginners',
      category: 'Data Science',
      instructor: 'Alice Wonderland',
      status: 'Published',
      enrollments: 3400,
      lastUpdated: new Date(Date.now() - 172800000)
    },
    {
      id: '4',
      title: 'Digital Marketing 101',
      category: 'Marketing',
      instructor: 'Bob Builder',
      status: 'Archived',
      enrollments: 500,
      lastUpdated: new Date(Date.now() - 259200000)
    }
  ];

  getStatusColor(status: string): string {
    switch (status) {
      case 'Published': return 'primary'; // Will use primary chip color (indigo) or customize
      case 'Draft': return 'accent';    // Green/Teal
      case 'Archived': return 'warn';   // Red
      default: return '';
    }
  }

  // Placeholder actions
  editCourse(id: string) { console.log('Edit', id); }
  deleteCourse(id: string) { console.log('Delete', id); }
}
