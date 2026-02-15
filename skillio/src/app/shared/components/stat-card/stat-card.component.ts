import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-stat-card',
  standalone: true,
  imports: [CommonModule, MatIconModule],
  template: `
    <div class="stat-card" [class.clickable]="clickable">
      <div class="stat-icon-wrapper" [style.background]="iconBgColor">
        <mat-icon [style.color]="iconColor">{{ icon }}</mat-icon>
      </div>
      <div class="stat-content">
        <p class="stat-value">{{ value | number }}</p>
        <p class="stat-label">{{ label }}</p>
        @if (trend !== undefined) {
          <div class="stat-trend" [class.positive]="trend > 0" [class.negative]="trend < 0">
            <mat-icon>{{ trend > 0 ? 'trending_up' : 'trending_down' }}</mat-icon>
            <span>{{ trend > 0 ? '+' : '' }}{{ trend }}%</span>
            <span class="trend-label">{{ trendLabel }}</span>
          </div>
        }
      </div>
    </div>
  `,
  styles: [`
    .stat-card {
      background: white;
      border-radius: 12px;
      padding: 24px;
      box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
      display: flex;
      gap: 16px;
      transition: all 0.2s ease;
      border: 1px solid #F3F4F6;

      &.clickable {
        cursor: pointer;
      }

      &:hover {
        box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
        transform: translateY(-2px);
      }

      .stat-icon-wrapper {
        width: 56px;
        height: 56px;
        border-radius: 12px;
        display: flex;
        align-items: center;
        justify-content: center;
        flex-shrink: 0;

        mat-icon {
          font-size: 28px;
          width: 28px;
          height: 28px;
        }
      }

      .stat-content {
        flex: 1;

        .stat-value {
          font-size: 32px;
          font-weight: 700;
          line-height: 1;
          margin: 0 0 4px 0;
          color: #111827;
        }

        .stat-label {
          font-size: 14px;
          color: #6B7280;
          margin: 0 0 8px 0;
        }

        .stat-trend {
          display: flex;
          align-items: center;
          gap: 4px;
          font-size: 12px;
          font-weight: 600;

          mat-icon {
            font-size: 16px;
            width: 16px;
            height: 16px;
          }

          &.positive {
            color: #10B981;
          }

          &.negative {
            color: #EF4444;
          }

          .trend-label {
            color: #6B7280;
            font-weight: 400;
            margin-left: 4px;
          }
        }
      }
    }
  `]
})
export class StatCardComponent {
  @Input() icon!: string;
  @Input() value!: number;
  @Input() label!: string;
  @Input() trend?: number;
  @Input() trendLabel?: string = 'from last month';
  @Input() iconColor: string = '#4F46E5';
  @Input() iconBgColor: string = '#EEF2FF';
  @Input() clickable: boolean = false;
}
