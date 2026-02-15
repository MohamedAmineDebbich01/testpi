import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatListModule } from '@angular/material/list';

interface Skill {
  id: string;
  name: string;
  type: 'Technical' | 'Creative' | 'Business';
  description: string;
  proficiency: number; // 0-100
  lastActivity: Date;
}

interface CareerMilestone {
  id: string;
  title: string;
  status: 'Achieved' | 'Upcoming';
  description: string;
  requiredSkills: string[];
}

@Component({
  selector: 'app-skills-career',
  standalone: true,
  imports: [CommonModule, MatCardModule, MatProgressBarModule, MatIconModule, MatButtonModule, MatListModule],
  templateUrl: './skills-career.component.html',
  styleUrl: './skills-career.component.scss'
})
export class SkillsCareerComponent {
  skills: Skill[] = [
    {
      id: '1',
      name: 'Angular',
      type: 'Technical',
      description: 'Building modern web applications.',
      proficiency: 75,
      lastActivity: new Date('2024-02-10')
    },
    {
      id: '2',
      name: 'TypeScript',
      type: 'Technical',
      description: 'Strict typing for JavaScript.',
      proficiency: 80,
      lastActivity: new Date('2024-02-09')
    },
    {
      id: '3',
      name: 'UI/UX Design',
      type: 'Creative',
      description: 'Creating intuitive user interfaces.',
      proficiency: 40,
      lastActivity: new Date('2024-02-05')
    },
    {
      id: '4',
      name: 'Project Management',
      type: 'Business',
      description: 'Managing agile development cycles.',
      proficiency: 20,
      lastActivity: new Date('2024-01-28')
    }
  ];

  milestones: CareerMilestone[] = [
    {
      id: 'm1',
      title: 'Junior Developer',
      status: 'Achieved',
      description: 'Master the basics of frontend development.',
      requiredSkills: ['HTML', 'CSS', 'JavaScript']
    },
    {
      id: 'm2',
      title: 'Mid-Level Developer',
      status: 'Upcoming',
      description: 'Gain expertise in Angular and backend integration.',
      requiredSkills: ['Angular', 'TypeScript', 'API Design']
    },
    {
      id: 'm3',
      title: 'Senior Architect',
      status: 'Upcoming',
      description: 'Lead projects and design scalable systems.',
      requiredSkills: ['System Design', 'Cloud Architecture', 'Leadership']
    }
  ];

  getSkillTypeColor(type: string): string {
    switch (type) {
      case 'Technical': return 'primary';
      case 'Creative': return 'accent';
      case 'Business': return 'warn';
      default: return 'primary';
    }
  }
}
