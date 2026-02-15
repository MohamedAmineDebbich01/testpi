import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatMenuModule } from '@angular/material/menu';

interface Certificate {
  id: string;
  title: string;
  issuer: string;
  issueDate: Date;
  certificateUrl: string;
  thumbnailUrl: string;
}

@Component({
  selector: 'app-certifications',
  standalone: true,
  imports: [CommonModule, MatCardModule, MatButtonModule, MatIconModule, MatMenuModule],
  templateUrl: './certifications.component.html',
  styleUrl: './certifications.component.scss'
})
export class CertificationsComponent {
  certificates: Certificate[] = [
    {
      id: 'c1',
      title: 'Advanced Angular Developer',
      issuer: 'Skillio',
      issueDate: new Date('2025-12-15'),
      certificateUrl: '#',
      thumbnailUrl: 'assets/cert-angular.jpg'
    },
    {
      id: 'c2',
      title: 'Frontend Fundamentals',
      issuer: 'Skillio',
      issueDate: new Date('2025-08-20'),
      certificateUrl: '#',
      thumbnailUrl: 'assets/cert-frontend.jpg'
    }
  ];

  downloadCert(id: string) { console.log('Downloading', id); }
  shareCert(id: string) { console.log('Sharing', id); }
}
