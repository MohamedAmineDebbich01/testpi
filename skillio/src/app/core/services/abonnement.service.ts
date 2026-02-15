import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable, of } from 'rxjs';
import { Abonnement, CreateAbonnementRequest, UpdateAbonnementRequest, CompanySubscription } from '../../core/models/abonnement.model';

@Injectable({
  providedIn: 'root'
})
export class AbonnementService {
  private apiUrl = '/api/abonnements'; // Will be replaced with actual backend endpoint

  private mockAbonnements: Abonnement[] = [
    {
      id: '1',
      name: 'Starter Plan',
      duration: 1,
      price: 99,
      features: [
        'Up to 10 learners',
        'Basic course catalog',
        'Email support',
        'Monthly reports'
      ],
      status: 'active',
      description: 'Perfect for small teams getting started',
      createdAt: new Date('2024-01-01'),
      updatedAt: new Date('2024-02-01')
    },
    {
      id: '2',
      name: 'Professional Plan',
      duration: 3,
      price: 249,
      features: [
        'Up to 50 learners',
        'Advanced course catalog',
        'Priority email + phone support',
        'Weekly reports',
        'Custom branding',
        'API access'
      ],
      status: 'active',
      description: 'Ideal for growing organizations',
      createdAt: new Date('2024-01-05'),
      updatedAt: new Date('2024-02-05')
    },
    {
      id: '3',
      name: 'Enterprise Plan',
      duration: 12,
      price: 999,
      features: [
        'Unlimited learners',
        'Full course catalog',
        '24/7 dedicated support',
        'Real-time analytics',
        'Custom branding',
        'API access',
        'SSO integration',
        'Custom integrations'
      ],
      status: 'active',
      description: 'For large enterprises with advanced needs',
      createdAt: new Date('2024-01-10'),
      updatedAt: new Date('2024-02-10')
    },
    {
      id: '4',
      name: 'Legacy Plan',
      duration: 6,
      price: 149,
      features: [
        'Up to 25 learners',
        'Standard course catalog',
        'Email support'
      ],
      status: 'inactive',
      description: 'No longer offered',
      createdAt: new Date('2023-12-01'),
      updatedAt: new Date('2024-01-20')
    }
  ];

  private mockSubscriptions: CompanySubscription[] = [
    {
      id: 'sub-1',
      entrepriseId: '1',
      abonnementId: '1',
      subscriptionStatus: 'active',
      startDate: new Date('2024-01-15'),
      endDate: new Date('2024-04-15'),
      autoRenew: true
    },
    {
      id: 'sub-2',
      entrepriseId: '2',
      abonnementId: '2',
      subscriptionStatus: 'active',
      startDate: new Date('2024-02-01'),
      endDate: new Date('2024-11-01'),
      autoRenew: true
    }
  ];

  private abonnementsSubject = new BehaviorSubject<Abonnement[]>(this.mockAbonnements);
  abonnements$ = this.abonnementsSubject.asObservable();

  constructor(private http: HttpClient) {}

  getAll(): Observable<Abonnement[]> {
    // TODO: Replace with actual HTTP call when backend is ready
    // return this.http.get<Abonnement[]>(this.apiUrl);
    return of(this.mockAbonnements);
  }

  getActive(): Observable<Abonnement[]> {
    return of(this.mockAbonnements.filter(a => a.status === 'active'));
  }

  getById(id: string): Observable<Abonnement | undefined> {
    return of(this.mockAbonnements.find(a => a.id === id));
  }

  create(request: CreateAbonnementRequest): Observable<Abonnement> {
    const newAbonnement: Abonnement = {
      id: Date.now().toString(),
      ...request,
      status: 'active',
      createdAt: new Date(),
      updatedAt: new Date()
    };
    this.mockAbonnements.push(newAbonnement);
    this.abonnementsSubject.next([...this.mockAbonnements]);
    return of(newAbonnement);
  }

  update(id: string, request: UpdateAbonnementRequest): Observable<Abonnement> {
    const index = this.mockAbonnements.findIndex(a => a.id === id);
    if (index !== -1) {
      this.mockAbonnements[index] = {
        ...this.mockAbonnements[index],
        ...request,
        updatedAt: new Date()
      };
      this.abonnementsSubject.next([...this.mockAbonnements]);
    }
    return of(this.mockAbonnements[index]);
  }

  delete(id: string): Observable<void> {
    this.mockAbonnements = this.mockAbonnements.filter(a => a.id !== id);
    this.abonnementsSubject.next([...this.mockAbonnements]);
    return of(void 0);
  }

  getSubscriptionsByEntreprise(entrepriseId: string): Observable<CompanySubscription[]> {
    return of(this.mockSubscriptions.filter(s => s.entrepriseId === entrepriseId));
  }

  subscribe(entrepriseId: string, abonnementId: string): Observable<CompanySubscription> {
    const newSubscription: CompanySubscription = {
      id: Date.now().toString(),
      entrepriseId,
      abonnementId,
      subscriptionStatus: 'active',
      startDate: new Date(),
      endDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000),
      autoRenew: true
    };
    this.mockSubscriptions.push(newSubscription);
    return of(newSubscription);
  }
}
