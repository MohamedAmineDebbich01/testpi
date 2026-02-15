import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatCardModule } from '@angular/material/card';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-landing',
  standalone: true,
  imports: [CommonModule, MatButtonModule, MatIconModule, MatCardModule, RouterLink],
  templateUrl: './landing.component.html',
  styleUrl: './landing.component.scss'
})
export class LandingComponent {
  features = [
    {
      icon: 'school',
      title: 'Expert Instructors',
      description: 'Learn from industry leaders who have real-world experience and passion for teaching.'
    },
    {
      icon: 'update',
      title: 'Lifetime Access',
      description: 'Once you enroll, the content is yours forever. Learn at your own pace.'
    },
    {
      icon: 'verified',
      title: 'Recognized Certificates',
      description: 'Earn certificates upon completion to showcase your skills on your resume and LinkedIn.'
    },
    {
      icon: 'groups',
      title: 'Community Support',
      description: 'Join a vibrant community of learners and get help whenever you need it.'
    },
    {
      icon: 'work',
      title: 'Career Guidance',
      description: 'Get personalized career advice and roadmap to land your dream job.'
    },
    {
      icon: 'devices',
      title: 'Learn Anywhere',
      description: 'Access courses on mobile, tablet, or desktop. Sync your progress seamlessly.'
    }
  ];

  testimonials = [
    {
      name: 'Sarah Johnson',
      role: 'Frontend Developer',
      content: 'Skillio transformed my career. The structured path helped me go from zero to hired in 6 months.',
      avatar: 'assets/avatars/user1.jpg' // Placeholder
    },
    {
      name: 'Michael Chen',
      role: 'Data Scientist',
      content: 'The quality of content is unmatched. Everything is up-to-date and practical.',
      avatar: 'assets/avatars/user2.jpg'
    },
    {
      name: 'Jessica Williams',
      role: 'Product Manager',
      content: 'I love the interactive approach. It’s not just watching videos, but actually doing.',
      avatar: 'assets/avatars/user3.jpg'
    }
  ];
}
