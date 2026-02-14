import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CourseCardComponent } from '../../components/course-card/course-card.component';
import { Course } from '../../models/course.model';
import AOS from 'aos';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, CourseCardComponent],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss'
})
export class HomeComponent implements OnInit {

  categories = [
    { name: 'Design', icon: 'fas fa-pencil-ruler', color: 'orange' },
    { name: 'Development', icon: 'fas fa-code', color: 'blue' },
    { name: 'Marketing', icon: 'fas fa-bullhorn', color: 'pink' },
    { name: 'Business', icon: 'fas fa-briefcase', color: 'yellow' },
    { name: 'Lifestyle', icon: 'fas fa-coffee', color: 'green' },
    { name: 'Photography', icon: 'fas fa-camera', color: 'purple' }
  ];

  stats = [
    { value: '250k', label: 'Students', icon: 'fas fa-user-graduate', color: 'blue' },
    { value: '1000+', label: 'Courses', icon: 'fas fa-book-open', color: 'orange' },
    { value: '150+', label: 'Instructors', icon: 'fas fa-chalkboard-teacher', color: 'purple' },
    { value: '100%', label: 'Satisfaction', icon: 'fas fa-smile', color: 'green' }
  ];

  courses = signal<Course[]>([
    {
      id: 1,
      title: 'The Complete Web Developer Course 2.0',
      description: 'Learn Web Development by building 25 websites and mobile apps using HTML, CSS, Javascript, PHP, Python, MySQL & more!',
      rating: 4.5,
      reviewsCount: 120,
      duration: '12h 30m',
      lecturesCount: 65,
      price: 49,
      instructor: { name: 'John Doe', avatar: 'assets/images/user1.jpg' },
      category: 'development',
      icon: 'fab fa-html5',
      isFavorite: false,
      level: 'Beginner'
    },
    {
      id: 2,
      title: 'Learn Photoshop, Web Design & Profitable Freelancing',
      description: 'Master Photoshop and Web Design with this comprehensive course. Learn how to design websites, apps, and more.',
      rating: 4.8,
      reviewsCount: 85,
      duration: '22h 15m',
      lecturesCount: 42,
      price: 89,
      instructor: { name: 'Jane Smith', avatar: 'assets/images/user2.jpg' },
      category: 'design',
      icon: 'fab fa-sketch',
      isFavorite: true,
      level: 'Advanced'
    },
    {
      id: 3,
      title: 'The Complete Digital Marketing Course - 12 Courses in 1',
      description: 'Master Digital Marketing Strategy, Social Media Marketing, SEO, YouTube, Email, Facebook Marketing, Analytics & More!',
      rating: 4.2,
      reviewsCount: 45,
      duration: '8h 10m',
      lecturesCount: 30,
      price: 29,
      instructor: { name: 'Mike Ross', avatar: 'assets/images/user3.jpg' },
      category: 'business',
      icon: 'fas fa-chart-line',
      isFavorite: false,
      level: 'Intermediate'
    },
    {
      id: 4,
      title: 'Python for Data Science and Machine Learning Bootcamp',
      description: 'Learn how to use NumPy, Pandas, Seaborn, Matplotlib, Plotly, Scikit-Learn, Machine Learning, Tensorflow, and more!',
      rating: 4.9,
      reviewsCount: 200,
      duration: '25h 00m',
      lecturesCount: 110,
      price: 99,
      instructor: { name: 'Sarah Jessica', avatar: 'assets/images/user4.jpg' },
      category: 'programming',
      icon: 'fab fa-python',
      isFavorite: false,
      level: 'Advanced'
    },
    {
      id: 5,
      title: 'User Experience Design Essentials - Adobe XD UI UX Design',
      description: 'Use XD to get a job in UI Design, User Interface, User Experience design, UX design & Web Design',
      rating: 4.7,
      reviewsCount: 150,
      duration: '9h 45m',
      lecturesCount: 55,
      price: 75,
      instructor: { name: 'David Miller', avatar: 'assets/images/user5.jpg' },
      category: 'design',
      icon: 'fab fa-adobe',
      isFavorite: false,
      level: 'Intermediate'
    },
    {
      id: 6,
      title: 'Angular - The Complete Guide (2024 Edition)',
      description: 'Master Angular 14 (formerly "Angular 2") and build awesome, reactive web apps with the successor of Angular.js',
      rating: 4.6,
      reviewsCount: 300,
      duration: '34h 20m',
      lecturesCount: 200,
      price: 19,
      instructor: { name: 'Max Schwarz', avatar: 'assets/images/user6.jpg' },
      category: 'development',
      icon: 'fab fa-angular',
      isFavorite: true,
      level: 'Advanced'
    }
  ]);

  ngOnInit() {
    AOS.init({
      duration: 800,
      easing: 'ease-in-out',
      once: true,
      mirror: false
    });
  }
}
