import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { CourseCardComponent } from '../../components/course-card/course-card.component';
import { Course } from '../../models/course.model';

@Component({
  selector: 'app-catalog',
  standalone: true,
  imports: [CommonModule, FormsModule, CourseCardComponent],
  templateUrl: './catalog.component.html',
  styleUrl: './catalog.component.scss'
})
export class CatalogComponent {
  searchQuery = '';
  selectedCategory = 'all';
  selectedLevel = 'all';
  priceRange = 100;

  categories = [
    { id: 'all', name: 'All Categories' },
    { id: 'dev', name: 'Development' },
    { id: 'design', name: 'Design' },
    { id: 'business', name: 'Business' },
    { id: 'marketing', name: 'Marketing' }
  ];

  levels = [
    { id: 'all', name: 'All Levels' },
    { id: 'beginner', name: 'Beginner' },
    { id: 'intermediate', name: 'Intermediate' },
    { id: 'expert', name: 'Expert' }
  ];

  courses: Course[] = [
    {
      id: 1,
      title: 'Complete Web Development Bootcamp 2024',
      description: 'Become a full-stack web developer with just one course. HTML, CSS, Javascript, Node, React, MongoDB, build real projects.',
      instructor: {
        name: 'Dr. Angela Yu',
        avatar: 'assets/images/avatar-1.jpg'
      },
      rating: 4.8,
      reviewsCount: 15400,
      price: 89.99,
      category: 'development',
      level: 'Beginner',
      duration: '42h',
      lecturesCount: 450,
      icon: 'fa-code',
      isFavorite: false,
      thumbnailUrl: 'assets/images/course-1.jpg'
    },
    {
      id: 2,
      title: 'User Experience Design Essentials - Adobe XD UI UX Design',
      description: 'Learn UI/UX design from scratch. Design mobile apps & websites.',
      instructor: {
        name: 'Daniel Walter Scott',
        avatar: 'assets/images/avatar-2.jpg'
      },
      rating: 4.6,
      reviewsCount: 8200,
      price: 49.99,
      category: 'design',
      level: 'Beginner',
      duration: '12h',
      lecturesCount: 95,
      icon: 'fa-pen-nib',
      isFavorite: true,
      thumbnailUrl: 'assets/images/course-2.jpg'
    },
    {
      id: 3,
      title: 'Python for Data Science and Machine Learning Bootcamp',
      description: 'Learn Python for Data Science and Machine Learning.',
      instructor: {
        name: 'Jose Portilla',
        avatar: 'assets/images/avatar-3.jpg'
      },
      rating: 4.7,
      reviewsCount: 23100,
      price: 94.99,
      category: 'development',
      level: 'Intermediate',
      duration: '25h',
      lecturesCount: 110,
      icon: 'fa-python',
      isFavorite: false,
      thumbnailUrl: 'assets/images/course-3.jpg'
    },
    {
      id: 4,
      title: 'The Complete Digital Marketing Course',
      description: 'Master Digital Marketing Strategy, Social Media Marketing, SEO, YouTube, Email, Facebook Marketing, Analytics & More!',
      instructor: {
        name: 'Rob Percival',
        avatar: 'assets/images/avatar-4.jpg'
      },
      rating: 4.5,
      reviewsCount: 11500,
      price: 69.99,
      category: 'business',
      level: 'Beginner',
      duration: '22h',
      lecturesCount: 150,
      icon: 'fa-bullhorn',
      isFavorite: false,
      thumbnailUrl: 'assets/images/course-4.jpg'
    },
    {
      id: 5,
      title: 'Microsoft Excel - Excel from Beginner to Advanced',
      description: 'Master Microsoft Excel from Beginner to Advanced',
      instructor: {
        name: 'Kyle Pew',
        avatar: 'assets/images/avatar-5.jpg'
      },
      rating: 4.9,
      reviewsCount: 35000,
      price: 39.99,
      category: 'business',
      level: 'Advanced',
      duration: '18h',
      lecturesCount: 80,
      icon: 'fa-file-excel',
      isFavorite: true,
      thumbnailUrl: 'assets/images/course-5.jpg'
    },
    {
      id: 6,
      title: 'React - The Complete Guide (incl Hooks, React Router, Redux)',
      description: 'Dive in and learn React.js from scratch! Learn Reactjs, Hooks, Redux, React Routing, Animations, Next.js and way more!',
      instructor: {
        name: 'Maximilian',
        avatar: 'assets/images/avatar-6.jpg'
      },
      rating: 4.8,
      reviewsCount: 42000,
      price: 84.99,
      category: 'development',
      level: 'Advanced',
      duration: '48h',
      lecturesCount: 320,
      icon: 'fa-react',
      isFavorite: false,
      thumbnailUrl: 'assets/images/course-6.jpg'
    }
  ];

  filteredCourses() {
    return this.courses.filter(course => {
      const matchCategory = this.selectedCategory === 'all' || course.category.toLowerCase().includes(this.selectedCategory);
      const matchSearch = course.title.toLowerCase().includes(this.searchQuery.toLowerCase());
      return matchCategory && matchSearch;
    });
  }
}
