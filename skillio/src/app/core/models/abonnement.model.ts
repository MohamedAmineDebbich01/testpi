export interface Abonnement {
  id: string;
  name: string;
  duration: number; // in months
  price: number; // in currency units
  features: string[];
  status: 'active' | 'inactive';
  description?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface CreateAbonnementRequest {
  name: string;
  duration: number;
  price: number;
  features: string[];
  description?: string;
}

export interface UpdateAbonnementRequest extends Partial<CreateAbonnementRequest> {
  status?: 'active' | 'inactive';
}

export interface CompanySubscription {
  id: string;
  entrepriseId: string;
  abonnementId: string;
  subscriptionStatus: 'active' | 'expired' | 'pending';
  startDate: Date;
  endDate: Date;
  autoRenew: boolean;
}
