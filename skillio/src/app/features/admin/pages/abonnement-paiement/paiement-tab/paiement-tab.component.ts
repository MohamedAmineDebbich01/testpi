import { Component, inject, signal, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatTableModule } from '@angular/material/table';
import { MatPaginatorModule, PageEvent } from '@angular/material/paginator';
import { MatMenuModule } from '@angular/material/menu';
import { MatChipsModule } from '@angular/material/chips';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatSelectModule } from '@angular/material/select';
import { MatInputModule } from '@angular/material/input';
import { PaiementService } from '../../../../../core/services/paiement.service';
import { Paiement, PaiementSummary } from '../../../../../core/models/paiement.model';
import { StatCardComponent } from '../../../../../shared/components/stat-card/stat-card.component';

@Component({
  selector: 'app-paiement-tab',
  standalone: true,
  imports: [
    CommonModule,
    MatButtonModule,
    MatIconModule,
    MatTableModule,
    MatPaginatorModule,
    MatMenuModule,
    MatChipsModule,
    MatFormFieldModule,
    MatSelectModule,
    MatInputModule,
    StatCardComponent
  ],
  templateUrl: './paiement-tab.component.html',
  styleUrl: './paiement-tab.component.scss'
})
export class PaiementTabComponent implements OnInit {
  private paiementService = inject(PaiementService);

  paiements = signal<Paiement[]>([]);
  filteredPaiements = signal<Paiement[]>([]);
  summary = signal<PaiementSummary | null>(null);
  pageIndex = signal(0);
  pageSize = signal(10);
  displayedColumns = ['date', 'description', 'amount', 'status', 'method', 'reference'];
  totalItems = signal(0);
  statusFilter = signal<string>('');

  ngOnInit() {
    this.loadPaiements();
    this.loadSummary();
  }

  loadPaiements() {
    this.paiementService.getAll().subscribe((paiements: Paiement[]) => {
      this.paiements.set(paiements);
      this.applyFilter();
      this.totalItems.set(paiements.length);
    });
  }

  loadSummary() {
    this.paiementService.getSummary().subscribe((summary: PaiementSummary) => {
      this.summary.set(summary);
    });
  }

  applyFilter() {
    let filtered = this.paiements();
    if (this.statusFilter()) {
      filtered = filtered.filter(p => p.status === this.statusFilter());
    }
    this.filteredPaiements.set(filtered);
    this.pageIndex.set(0);
    this.totalItems.set(filtered.length);
  }

  onStatusFilterChange(status: string) {
    this.statusFilter.set(status);
    this.applyFilter();
  }

  onPageChange(event: PageEvent) {
    this.pageIndex.set(event.pageIndex);
    this.pageSize.set(event.pageSize);
  }

  getPaginatedData(): Paiement[] {
    const start = this.pageIndex() * this.pageSize();
    return this.filteredPaiements().slice(start, start + this.pageSize());
  }

  getStatusColor(status: string): string {
    switch (status) {
      case 'paid':
        return 'success';
      case 'pending':
        return 'warning';
      case 'failed':
        return 'danger';
      default:
        return 'primary';
    }
  }

  formatDate(date: Date): string {
    return new Date(date).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: '2-digit'
    });
  }
}
