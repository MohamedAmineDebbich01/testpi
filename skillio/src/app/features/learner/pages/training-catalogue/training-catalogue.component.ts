import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatSidenavModule } from '@angular/material/sidenav';
import { MatFormFieldModule } from '@angular/material/form-field';
import { CourseCardComponent } from '../../../../shared/components/course-card/course-card.component';

interface Course {
  id: string;
  title: string;
  category: string;
  skillLevel: 'Beginner' | 'Intermediate' | 'Advanced';
  thumbnail: string;
  description: string;
  rating: number;
  reviewCount: number;
  instructor: string;
  price: number;
}

@Component({
  selector: 'app-training-catalogue',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    MatButtonModule,
    MatIconModule,
    MatInputModule,
    MatSelectModule,
    MatCheckboxModule,
    MatSidenavModule,
    MatFormFieldModule,
    CourseCardComponent
  ],
  templateUrl: './training-catalogue.component.html',
  styleUrl: './training-catalogue.component.scss'
})
export class TrainingCatalogueComponent {
  searchQuery = '';
  selectedCategory = 'All';
  selectedLevel = 'All';

  categories = ['Development', 'Design', 'Business', 'Data Science', 'Marketing'];
  levels = ['Beginner', 'Intermediate', 'Advanced'];

  courses: Course[] = [
    {
      id: '1',
      title: 'Complete Web Development Bootcamp',
      category: 'Development',
      skillLevel: 'Beginner',
      thumbnail: 'assets/web-dev.jpg',
      description: 'Become a full-stack web developer with just one course.',
      rating: 4.8,
      reviewCount: 1500,
      instructor: 'Dr. Angela Yu',
      price: 99.99
    },
    {
      id: '2',
      title: 'Advanced React Patterns',
      category: 'Development',
      skillLevel: 'Advanced',
      thumbnail: 'assets/react.jpg',
      description: 'Level up your React skills with advanced patterns and techniques.',
      rating: 4.9,
      reviewCount: 300,
      instructor: 'Kent C. Dodds',
      price: 129.99
    },
    {
      id: '3',
      title: 'Digital Marketing Masterclass',
      category: 'Marketing',
      skillLevel: 'Beginner',
      thumbnail: 'assets/marketing.jpg',
      description: 'Master 12 digital marketing strategies in one course.',
      rating: 4.6,
      reviewCount: 2100,
      instructor: 'Phil Ebiner',
      price: 89.99
    },
    {
      id: '4',
      title: 'UX Design User Experience Design',
      category: 'Design',
      skillLevel: 'Intermediate',
      thumbnail: 'assets/ux.jpg',
      description: 'Design mobile apps & websites that stand out.',
      rating: 4.7,
      reviewCount: 890,
      instructor: 'Daniel Walter Scott',
      price: 109.99
    },
    {
      id: '5',
      title: 'Python for Data Science and Machine Learning',
      category: 'Data Science',
      skillLevel: 'Intermediate',
      thumbnail: 'assets/python-ds.jpg',
      description: 'Learn how to use NumPy, Pandas, Seaborn , Matplotlib , Plotly , Scikit-Learn , Machine Learning, Tensorflow , and more!',
      rating: 4.7,
      reviewCount: 5000,
      instructor: 'Jose Portilla',
      price: 119.99
    },
    {
      id: '6',
      title: 'Business Analysis Fundamentals',
      category: 'Business',
      skillLevel: 'Beginner',
      thumbnail: 'assets/business.jpg',
      description: 'Set yourself up for success as a Business Analyst.',
      rating: 4.5,
      reviewCount: 1200,
      instructor: 'The BA Guide',
      price: 79.99
    }
  ];

  get filteredCourses() {
    return this.courses.filter(course => {
      const matchSearch = course.title.toLowerCase().includes(this.searchQuery.toLowerCase()) ||
        course.description.toLowerCase().includes(this.searchQuery.toLowerCase());
      const matchCategory = this.selectedCategory === 'All' || course.category === this.selectedCategory;
      const matchLevel = this.selectedLevel === 'All' || course.skillLevel === this.selectedLevel;

      return matchSearch && matchCategory && matchLevel;
    });
  }
}
