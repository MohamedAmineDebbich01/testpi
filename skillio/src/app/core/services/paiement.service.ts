import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable, of } from 'rxjs';
import { Paiement, CreatePaiementRequest, PaiementSummary } from '../../core/models/paiement.model';

@Injectable({
  providedIn: 'root'
})
export class PaiementService {
  private apiUrl = '/api/paiements'; // Will be replaced with actual backend endpoint

  private mockPaiements: Paiement[] = [
    {
      id: '1',
      amount: 99,
      currency: 'EUR',
      date: new Date('2024-01-20'),
      status: 'paid',
      paymentMethod: 'card',
      subscriptionId: 'sub-1',
      linkedEntrepriseId: '1',
      description: 'Starter Plan subscription - Tech Solutions Inc',
      transactionId: 'TXN-001-2024',
      createdAt: new Date('2024-01-20'),
      updatedAt: new Date('2024-01-20')
    },
    {
      id: '2',
      amount: 249,
      currency: 'EUR',
      date: new Date('2024-02-05'),
      status: 'paid',
      paymentMethod: 'transfer',
      subscriptionId: 'sub-2',
      linkedEntrepriseId: '2',
      description: 'Professional Plan subscription - Global Finance Group',
      transactionId: 'TXN-002-2024',
      createdAt: new Date('2024-02-05'),
      updatedAt: new Date('2024-02-05')
    },
    {
      id: '3',
      amount: 99,
      currency: 'EUR',
      date: new Date('2024-02-20'),
      status: 'pending',
      paymentMethod: 'card',
      subscriptionId: 'sub-1',
      linkedEntrepriseId: '1',
      description: 'Starter Plan renewal - Tech Solutions Inc',
      transactionId: 'TXN-003-2024',
      createdAt: new Date('2024-02-20'),
      updatedAt: new Date('2024-02-20')
    },
    {
      id: '4',
      amount: 249,
      currency: 'EUR',
      date: new Date('2024-02-10'),
      status: 'failed',
      paymentMethod: 'card',
      subscriptionId: 'sub-2',
      linkedEntrepriseId: '2',
      description: 'Professional Plan upgrade - Global Finance Group',
      transactionId: 'TXN-004-2024',
      createdAt: new Date('2024-02-10'),
      updatedAt: new Date('2024-02-12')
    },
    {
      id: '5',
      amount: 500,
      currency: 'EUR',
      date: new Date('2024-01-10'),
      status: 'paid',
      paymentMethod: 'transfer',
      subscriptionId: 'sub-3',
      linkedUserId: 'user-5',
      description: 'Individual training package',
      transactionId: 'TXN-005-2024',
      createdAt: new Date('2024-01-10'),
      updatedAt: new Date('2024-01-10')
    }
  ];

  private paiementsSubject = new BehaviorSubject<Paiement[]>(this.mockPaiements);
  paiements$ = this.paiementsSubject.asObservable();

  constructor(private http: HttpClient) {}

  getAll(): Observable<Paiement[]> {
    // TODO: Replace with actual HTTP call when backend is ready
    // return this.http.get<Paiement[]>(this.apiUrl);
    return of(this.mockPaiements);
  }

  getById(id: string): Observable<Paiement | undefined> {
    return of(this.mockPaiements.find(p => p.id === id));
  }

  getByUser(userId: string): Observable<Paiement[]> {
    return of(this.mockPaiements.filter(p => p.linkedUserId === userId));
  }

  getByEntreprise(entrepriseId: string): Observable<Paiement[]> {
    return of(this.mockPaiements.filter(p => p.linkedEntrepriseId === entrepriseId));
  }

  getByStatus(status: string): Observable<Paiement[]> {
    return of(this.mockPaiements.filter(p => p.status === status));
  }

  create(request: CreatePaiementRequest): Observable<Paiement> {
    const newPaiement: Paiement = {
      id: Date.now().toString(),
      ...request,
      status: 'pending',
      transactionId: `TXN-${Date.now()}-2024`,
      createdAt: new Date(),
      updatedAt: new Date()
    };
    this.mockPaiements.push(newPaiement);
    this.paiementsSubject.next([...this.mockPaiements]);
    return of(newPaiement);
  }

  getSummary(): Observable<PaiementSummary> {
    const summary: PaiementSummary = {
      totalCollected: this.mockPaiements
        .filter(p => p.status === 'paid')
        .reduce((sum, p) => sum + p.amount, 0),
      pendingAmount: this.mockPaiements
        .filter(p => p.status === 'pending')
        .reduce((sum, p) => sum + p.amount, 0),
      failedAmount: this.mockPaiements
        .filter(p => p.status === 'failed')
        .reduce((sum, p) => sum + p.amount, 0),
      currencyCode: 'EUR'
    };
    return of(summary);
  }
}
