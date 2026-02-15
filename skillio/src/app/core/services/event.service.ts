import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { delay } from 'rxjs/operators';
import { Event, EventFilters, EventRegistration } from '../models/content.models';

@Injectable({
  providedIn: 'root'
})
export class EventService {
  private mockEvents: Event[] = [
    {
      id: 'e1',
      title: 'Global Tech Conference 2026',
      description: 'The biggest virtual tech conference of the year featuring speakers from Google, Meta, and Microsoft.',
      type: 'Conference',
      category: 'Industry Insights',
      thumbnail: 'https://images.unsplash.com/photo-1540575861501-7c0011e7a48f?auto=format&fit=crop&q=80&w=800',
      startDate: new Date('2026-03-15T09:00:00'),
      endDate: new Date('2026-03-17T17:00:00'),
      duration: 1440,
      location: 'Virtual - Zoom',
      platform: 'Zoom',
      spotsTotal: 5000,
      spotsAvailable: 1240,
      speakers: [
        { name: 'John Doe', title: 'CTO at CloudBase', avatar: 'https://ui-avatars.com/api/?name=John+Doe' }
      ],
      tags: ['Tech', 'Innovation', 'Future'],
      price: 0
    },
    {
      id: 'e2',
      title: 'Angular Performance Workshop',
      description: 'Hands-on workshop to optimize your Angular applications for speed and efficiency.',
      type: 'Workshop',
      category: 'Technical Skills',
      thumbnail: 'https://images.unsplash.com/photo-1517048676732-d65bc937f952?auto=format&fit=crop&q=80&w=800',
      startDate: new Date('2026-02-25T14:00:00'),
      endDate: new Date('2026-02-25T17:00:00'),
      duration: 180,
      location: 'Online - Webex',
      platform: 'Webex',
      spotsTotal: 50,
      spotsAvailable: 12,
      speakers: [
        { name: 'Emma Wilson', title: 'Google Developer Expert', avatar: 'https://ui-avatars.com/api/?name=Emma+Wilson' }
      ],
      tags: ['Angular', 'Frontend', 'Performance'],
      price: 49
    }
  ];

  constructor() { }

  getEvents(filters?: EventFilters): Observable<Event[]> {
    let events = [...this.mockEvents];

    if (filters?.type && filters.type !== 'All') {
      events = events.filter(e => e.type === filters.type);
    }

    return of(events).pipe(delay(500));
  }

  getEvent(id: string): Observable<Event | undefined> {
    const event = this.mockEvents.find(e => e.id === id);
    return of(event).pipe(delay(300));
  }

  registerForEvent(eventId: string, data: Partial<EventRegistration>): Observable<any> {
    return of({ success: true, message: 'Registration confirmed!' }).pipe(delay(1000));
  }
}
