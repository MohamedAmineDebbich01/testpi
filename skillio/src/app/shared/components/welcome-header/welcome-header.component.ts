import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
    selector: 'app-welcome-header',
    standalone: true,
    imports: [CommonModule],
    template: `
    <div class="welcome-header">
      <div class="header-content">
        <img [src]="avatar || 'assets/default-avatar.png'" class="avatar" alt="User Avatar">
        <div class="greeting">
          <h1>{{ greeting }}</h1>
          <p>{{ subtitle }}</p>
        </div>
      </div>
    </div>
  `,
    styles: [`
    .welcome-header {
      background: linear-gradient(135deg, #4F46E5 0%, #7C3AED 100%);
      border-radius: 16px;
      padding: 40px;
      margin-bottom: 32px;
      color: white;
      position: relative;
      overflow: hidden;

      &::before {
        content: '';
        position: absolute;
        top: 0;
        right: 0;
        width: 400px;
        height: 400px;
        background: radial-gradient(circle, rgba(255,255,255,0.1) 0%, transparent 70%);
        border-radius: 50%;
        transform: translate(30%, -30%);
      }

      .header-content {
        position: relative;
        z-index: 1;
        display: flex;
        align-items: center;
        gap: 24px;

        .avatar {
          width: 80px;
          height: 80px;
          border-radius: 50%;
          border: 4px solid rgba(255,255,255,0.3);
          object-fit: cover;
          background-color: #fff;
        }

        .greeting {
          h1 {
            font-size: 36px;
            font-weight: 700;
            margin: 0 0 8px 0;
          }

          p {
            font-size: 18px;
            opacity: 0.9;
            margin: 0;
          }
        }
      }
    }
  `]
})
export class WelcomeHeaderComponent {
    @Input() greeting: string = 'Welcome back!';
    @Input() subtitle: string = 'Continue your journey';
    @Input() avatar?: string;
}
