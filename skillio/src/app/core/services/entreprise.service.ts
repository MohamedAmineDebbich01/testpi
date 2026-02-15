import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable, of } from 'rxjs';
import { Entreprise, CreateEntrepriseRequest, UpdateEntrepriseRequest } from '../../core/models/entreprise.model';

@Injectable({
  providedIn: 'root'
})
export class EntrepriseService {
  private apiUrl = '/api/entreprises'; // Will be replaced with actual backend endpoint

  private mockEntreprises: Entreprise[] = [
    {
      id: '1',
      name: 'Tech Solutions Inc',
      logo: 'https://via.placeholder.com/100?text=Tech+Solutions',
      sector: 'Technology',
      contact: {
        email: 'contact@techsolutions.com',
        phone: '+33 1 23 45 67 89',
        address: '123 Tech Street',
        city: 'Paris',
        country: 'France'
      },
      assignedLearners: ['learner-1', 'learner-2', 'learner-3'],
      assignedTrainers: ['trainer-1'],
      status: 'active',
      subscriptionId: 'sub-1',
      createdAt: new Date('2024-01-15'),
      updatedAt: new Date('2024-02-01')
    },
    {
      id: '2',
      name: 'Global Finance Group',
      logo: 'https://via.placeholder.com/100?text=Global+Finance',
      sector: 'Finance',
      contact: {
        email: 'hr@globalfinance.com',
        phone: '+33 2 34 56 78 90',
        address: '456 Finance Avenue',
        city: 'Lyon',
        country: 'France'
      },
      assignedLearners: ['learner-4', 'learner-5'],
      assignedTrainers: ['trainer-2', 'trainer-3'],
      status: 'active',
      subscriptionId: 'sub-2',
      createdAt: new Date('2023-11-20'),
      updatedAt: new Date('2024-02-10')
    },
    {
      id: '3',
      name: 'Creative Design Studios',
      logo: 'https://via.placeholder.com/100?text=Creative+Design',
      sector: 'Design',
      contact: {
        email: 'info@creativedesign.com',
        phone: '+33 3 45 67 89 01',
        address: '789 Design Plaza',
        city: 'Marseille',
        country: 'France'
      },
      assignedLearners: ['learner-6'],
      assignedTrainers: [],
      status: 'inactive',
      createdAt: new Date('2024-01-05'),
      updatedAt: new Date('2024-01-25')
    }
  ];

  private entreprisesSubject = new BehaviorSubject<Entreprise[]>(this.mockEntreprises);
  entreprises$ = this.entreprisesSubject.asObservable();

  constructor(private http: HttpClient) {}

  getAll(): Observable<Entreprise[]> {
    // TODO: Replace with actual HTTP call when backend is ready
    // return this.http.get<Entreprise[]>(this.apiUrl);
    return of(this.mockEntreprises);
  }

  getById(id: string): Observable<Entreprise | undefined> {
    // TODO: Replace with actual HTTP call when backend is ready
    // return this.http.get<Entreprise>(`${this.apiUrl}/${id}`);
    return of(this.mockEntreprises.find(e => e.id === id));
  }

  create(request: CreateEntrepriseRequest): Observable<Entreprise> {
    const newEntreprise: Entreprise = {
      id: Date.now().toString(),
      ...request,
      assignedLearners: request.assignedLearners || [],
      assignedTrainers: request.assignedTrainers || [],
      status: 'active',
      createdAt: new Date(),
      updatedAt: new Date()
    };
    this.mockEntreprises.push(newEntreprise);
    this.entreprisesSubject.next([...this.mockEntreprises]);
    // TODO: Replace with actual HTTP call when backend is ready
    // return this.http.post<Entreprise>(this.apiUrl, request);
    return of(newEntreprise);
  }

  update(id: string, request: UpdateEntrepriseRequest): Observable<Entreprise> {
    const index = this.mockEntreprises.findIndex(e => e.id === id);
    if (index !== -1) {
      this.mockEntreprises[index] = {
        ...this.mockEntreprises[index],
        ...request,
        updatedAt: new Date()
      };
      this.entreprisesSubject.next([...this.mockEntreprises]);
    }
    // TODO: Replace with actual HTTP call when backend is ready
    // return this.http.put<Entreprise>(`${this.apiUrl}/${id}`, request);
    return of(this.mockEntreprises[index]);
  }

  delete(id: string): Observable<void> {
    this.mockEntreprises = this.mockEntreprises.filter(e => e.id !== id);
    this.entreprisesSubject.next([...this.mockEntreprises]);
    // TODO: Replace with actual HTTP call when backend is ready
    // return this.http.delete<void>(`${this.apiUrl}/${id}`);
    return of(void 0);
  }
}
