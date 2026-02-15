import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { delay } from 'rxjs/operators';
import { BlogPost, BlogFilters } from '../models/content.models';

@Injectable({
  providedIn: 'root'
})
export class BlogService {
  private mockPosts: BlogPost[] = [
    {
      id: '1',
      title: 'Mastering Angular 18: What is New?',
      slug: 'mastering-angular-18',
      category: 'Technical Skills',
      thumbnail: 'https://images.unsplash.com/photo-1593720213428-28a5b9e94613?auto=format&fit=crop&q=80&w=800',
      excerpt: 'Explore the latest features in Angular 18, including zoneless change detection and improved hydration.',
      content: '<p>Angular 18 is here with some amazing updates...</p>',
      author: {
        id: 'a1',
        name: 'Alex Johnson',
        avatar: 'https://ui-avatars.com/api/?name=Alex+Johnson',
        role: 'Senior Developer'
      },
      publishedDate: new Date('2026-02-01'),
      readTime: 6,
      tags: ['Angular', 'Web Dev', 'Frontend'],
      viewCount: 1200,
      featured: true
    },
    {
      id: '2',
      title: '10 Tips for a Successful Career in Tech',
      slug: 'tech-career-tips',
      category: 'Career Development',
      thumbnail: 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&q=80&w=800',
      excerpt: 'Navigating the tech industry can be challenging. Here are 10 tips to help you stay ahead.',
      content: '<p>Career growth in tech requires constant learning...</p>',
      author: {
        id: 'a2',
        name: 'Sarah Smith',
        avatar: 'https://ui-avatars.com/api/?name=Sarah+Smith',
        role: 'Career Coach'
      },
      publishedDate: new Date('2026-02-05'),
      readTime: 4,
      tags: ['Career', 'Soft Skills', 'Tech'],
      viewCount: 850
    },
    {
      id: '3',
      title: 'Deep Dive into Spring Boot Microservices',
      slug: 'spring-boot-microservices',
      category: 'Technical Skills',
      thumbnail: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&q=80&w=800',
      excerpt: 'Learn how to build scalable microservices using Spring Boot and Spring Cloud.',
      content: '<p>Microservices architecture has become the standard...</p>',
      author: {
        id: 'a3',
        name: 'David Chen',
        avatar: 'https://ui-avatars.com/api/?name=David+Chen',
        role: 'Backend Architect'
      },
      publishedDate: new Date('2026-02-08'),
      readTime: 8,
      tags: ['Spring Boot', 'Java', 'Backend'],
      viewCount: 2100
    }
  ];

  constructor() { }

  getBlogPosts(filters?: BlogFilters): Observable<BlogPost[]> {
    let posts = [...this.mockPosts];

    if (filters?.category && filters.category !== 'All Categories') {
      posts = posts.filter(p => p.category === filters.category);
    }

    if (filters?.search) {
      const query = filters.search.toLowerCase();
      posts = posts.filter(p =>
        p.title.toLowerCase().includes(query) ||
        p.excerpt.toLowerCase().includes(query)
      );
    }

    return of(posts).pipe(delay(500));
  }

  getBlogPost(slug: string): Observable<BlogPost | undefined> {
    const post = this.mockPosts.find(p => p.slug === slug);
    return of(post).pipe(delay(300));
  }
}
