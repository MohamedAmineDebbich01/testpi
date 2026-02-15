import { Component, inject, signal, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatTableModule } from '@angular/material/table';
import { MatPaginatorModule, PageEvent } from '@angular/material/paginator';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatMenuModule } from '@angular/material/menu';
import { MatDialog } from '@angular/material/dialog';
import { EntrepriseService } from '../../../../core/services/entreprise.service';
import { Entreprise } from '../../../../core/models/entreprise.model';
import { EntrepriseFormComponent } from './entreprise-form/entreprise-form.component';
import { ConfirmationDialogComponent } from '../../../../shared/components/confirmation-dialog/confirmation-dialog.component';

@Component({
  selector: 'app-gestion-entreprise',
  standalone: true,
  imports: [
    CommonModule,
    MatButtonModule,
    MatIconModule,
    MatTableModule,
    MatPaginatorModule,
    MatInputModule,
    MatFormFieldModule,
    MatMenuModule
  ],
  templateUrl: './gestion-entreprise.component.html',
  styleUrl: './gestion-entreprise.component.scss'
})
export class GestionEntrepriseComponent implements OnInit {
  private entrepriseService = inject(EntrepriseService);
  private dialog = inject(MatDialog);

  entreprises = signal<Entreprise[]>([]);
  filteredEntreprises = signal<Entreprise[]>([]);
  searchQuery = signal('');
  pageIndex = signal(0);
  pageSize = signal(10);
  displayedColumns = ['name', 'sector', 'contact', 'learners', 'status', 'actions'];
  totalItems = signal(0);

  ngOnInit() {
    this.loadEntreprises();
  }

  loadEntreprises() {
    this.entrepriseService.getAll().subscribe((entreprises: Entreprise[]) => {
      this.entreprises.set(entreprises);
      this.applyFilter();
      this.totalItems.set(entreprises.length);
    });
  }

  applyFilter() {
    const query = this.searchQuery().toLowerCase();
    const filtered = this.entreprises().filter(e =>
      e.name.toLowerCase().includes(query) ||
      e.sector.toLowerCase().includes(query) ||
      e.contact.email.toLowerCase().includes(query)
    );
    this.filteredEntreprises.set(filtered);
  }

  onSearchChange(value: string) {
    this.searchQuery.set(value);
    this.pageIndex.set(0);
    this.applyFilter();
  }

  onPageChange(event: PageEvent) {
    this.pageIndex.set(event.pageIndex);
    this.pageSize.set(event.pageSize);
  }

  getPaginatedData(): Entreprise[] {
    const start = this.pageIndex() * this.pageSize();
    return this.filteredEntreprises().slice(start, start + this.pageSize());
  }

  openAddDialog() {
    const dialogRef = this.dialog.open(EntrepriseFormComponent, {
      width: '600px',
      data: { mode: 'create' }
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        this.loadEntreprises();
      }
    });
  }

  openEditDialog(entreprise: Entreprise) {
    const dialogRef = this.dialog.open(EntrepriseFormComponent, {
      width: '600px',
      data: { mode: 'edit', entreprise }
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        this.loadEntreprises();
      }
    });
  }

  openDeleteDialog(entreprise: Entreprise) {
    const dialogRef = this.dialog.open(ConfirmationDialogComponent, {
      width: '400px',
      data: {
        title: 'Delete Company',
        message: `Are you sure you want to delete "${entreprise.name}"? This action cannot be undone.`,
        confirmText: 'Delete',
        confirmColor: 'warn'
      }
    });

    dialogRef.afterClosed().subscribe((result: any) => {
      if (result) {
        this.entrepriseService.delete(entreprise.id).subscribe(() => {
          this.loadEntreprises();
        });
      }
    });
  }

  getStatusColor(status: string): string {
    return status === 'active' ? 'success' : 'warn';
  }
}
