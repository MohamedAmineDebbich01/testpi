export interface Paiement {
  id: string;
  amount: number;
  currency: string; // e.g., 'EUR', 'USD'
  date: Date;
  status: 'pending' | 'paid' | 'failed' | 'refunded';
  paymentMethod?: string; // e.g., 'card', 'transfer', 'cheque'
  subscriptionId: string;
  linkedUserId?: string; // If payment is associated with a user
  linkedEntrepriseId?: string; // If payment is associated with a company
  description?: string;
  transactionId?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface CreatePaiementRequest {
  amount: number;
  currency: string;
  date: Date;
  subscriptionId: string;
  linkedUserId?: string;
  linkedEntrepriseId?: string;
  paymentMethod?: string;
  description?: string;
}

export interface PaiementSummary {
  totalCollected: number;
  pendingAmount: number;
  failedAmount: number;
  currencyCode: string;
}
