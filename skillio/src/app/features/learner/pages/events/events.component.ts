import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatTabsModule } from '@angular/material/tabs';
import { MatDividerModule } from '@angular/material/divider';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { MatTooltipModule } from '@angular/material/tooltip';
import { EventService } from '../../../../core/services/event.service';
import { Event, EventFilters } from '../../../../core/models/content.models';

@Component({
  selector: 'app-events',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    RouterLink,
    MatCardModule,
    MatButtonModule,
    MatIconModule,
    MatInputModule,
    MatSelectModule,
    MatFormFieldModule,
    MatTabsModule,
    MatDividerModule,
    MatProgressBarModule,
    MatTooltipModule
  ],
  templateUrl: './events.component.html',
  styleUrl: './events.component.scss'
})
export class EventsComponent implements OnInit {
  private eventService = inject(EventService);

  events: Event[] = [];
  isLoading = false;

  types = ['All', 'Webinar', 'Workshop', 'Conference', 'Networking'];

  filters: EventFilters = {
    type: 'All',
    category: 'All',
    dateRange: 'all'
  };

  activeTab = 0; // 0: Upcoming, 1: Past, 2: My Events

  ngOnInit(): void {
    this.loadEvents();
  }

  loadEvents(): void {
    this.isLoading = true;
    this.eventService.getEvents(this.filters).subscribe(events => {
      this.events = events;
      this.isLoading = false;
    });
  }

  onFilterChange(): void {
    this.loadEvents();
  }

  onTabChange(index: number): void {
    this.activeTab = index;
    // In a real app, logic for past/my events would go here
    this.loadEvents();
  }
}

