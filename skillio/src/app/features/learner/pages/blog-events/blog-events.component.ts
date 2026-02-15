import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatTabsModule } from '@angular/material/tabs';

interface BlogPost {
  id: string;
  title: string;
  category: string;
  thumbnail: string;
  excerpt: string;
  author: string;
  publishDate: Date;
}

interface Event {
  id: string;
  title: string;
  description: string;
  date: Date;
  type: 'Webinar' | 'Workshop' | 'Conference';
  thumbnail: string;
}

@Component({
  selector: 'app-blog-events',
  standalone: true,
  imports: [CommonModule, MatCardModule, MatButtonModule, MatIconModule, MatTabsModule],
  templateUrl: './blog-events.component.html',
  styleUrl: './blog-events.component.scss'
})
export class BlogEventsComponent {
  posts: BlogPost[] = [
    {
      id: '1',
      title: 'Top 5 Angular Features in 2026',
      category: 'Development',
      thumbnail: 'assets/blog-angular.jpg',
      excerpt: 'Discover the latest features that are changing the way we build web apps.',
      author: 'John Doe',
      publishDate: new Date('2026-01-15')
    },
    {
      id: '2',
      title: 'The Future of Remote Work',
      category: 'Career',
      thumbnail: 'assets/blog-remote.jpg',
      excerpt: 'How to stay productive and connected in a distributed team environment.',
      author: 'Jane Smith',
      publishDate: new Date('2026-02-01')
    }
  ];

  events: Event[] = [
    {
      id: 'e1',
      title: 'Spring Boot Summit 2026',
      description: 'The biggest conference for Spring developers.',
      date: new Date('2026-03-20'),
      type: 'Conference',
      thumbnail: 'assets/event-spring.jpg'
    },
    {
      id: 'e2',
      title: 'Mastering RXJS Operators',
      description: 'A hands-on workshop to master observables.',
      date: new Date('2026-02-25'),
      type: 'Workshop',
      thumbnail: 'assets/event-rxjs.jpg'
    }
  ];
}
