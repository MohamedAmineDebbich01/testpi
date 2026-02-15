import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatTabsModule } from '@angular/material/tabs';
import { MatIconModule } from '@angular/material/icon';
import { AbonnementTabComponent } from './abonnement-tab/abonnement-tab.component';
import { PaiementTabComponent } from './paiement-tab/paiement-tab.component';

@Component({
  selector: 'app-abonnement-paiement',
  standalone: true,
  imports: [
    CommonModule,
    MatTabsModule,
    MatIconModule,
    AbonnementTabComponent,
    PaiementTabComponent
  ],
  templateUrl: './abonnement-paiement.component.html',
  styleUrl: './abonnement-paiement.component.scss'
})
export class AbonnementPaiementComponent {}
