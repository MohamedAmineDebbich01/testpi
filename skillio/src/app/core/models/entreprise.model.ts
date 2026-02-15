export interface Entreprise {
  id: string;
  name: string;
  logo?: string;
  sector: string;
  contact: {
    email: string;
    phone: string;
    address: string;
    city: string;
    country: string;
  };
  assignedLearners: string[]; // User IDs
  assignedTrainers: string[]; // User IDs
  status: 'active' | 'inactive';
  subscriptionId?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface CreateEntrepriseRequest {
  name: string;
  logo?: string;
  sector: string;
  contact: {
    email: string;
    phone: string;
    address: string;
    city: string;
    country: string;
  };
  assignedLearners?: string[];
  assignedTrainers?: string[];
}

export interface UpdateEntrepriseRequest extends Partial<CreateEntrepriseRequest> {
  status?: 'active' | 'inactive';
}
