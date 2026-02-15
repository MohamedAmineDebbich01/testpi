import { Component, inject, signal, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatTableModule } from '@angular/material/table';
import { MatPaginatorModule, PageEvent } from '@angular/material/paginator';
import { MatMenuModule } from '@angular/material/menu';
import { MatChipsModule } from '@angular/material/chips';
import { MatDialog } from '@angular/material/dialog';
import { AbonnementService } from '../../../../../core/services/abonnement.service';
import { Abonnement } from '../../../../../core/models/abonnement.model';
import { AbonnementFormComponent } from './abonnement-form/abonnement-form.component';
import { ConfirmationDialogComponent } from '../../../../../shared/components/confirmation-dialog/confirmation-dialog.component';

@Component({
  selector: 'app-abonnement-tab',
  standalone: true,
  imports: [
    CommonModule,
    MatButtonModule,
    MatIconModule,
    MatTableModule,
    MatPaginatorModule,
    MatMenuModule,
    MatChipsModule
  ],
  templateUrl: './abonnement-tab.component.html',
  styleUrl: './abonnement-tab.component.scss'
})
export class AbonnementTabComponent implements OnInit {
  private abonnementService = inject(AbonnementService);
  private dialog = inject(MatDialog);

  abonnements = signal<Abonnement[]>([]);
  filteredAbonnements = signal<Abonnement[]>([]);
  pageIndex = signal(0);
  pageSize = signal(10);
  displayedColumns = ['name', 'duration', 'price', 'features', 'status', 'actions'];
  totalItems = signal(0);

  ngOnInit() {
    this.loadAbonnements();
  }

  loadAbonnements() {
    this.abonnementService.getAll().subscribe((abonnements: Abonnement[]) => {
      this.abonnements.set(abonnements);
      this.filteredAbonnements.set(abonnements);
      this.totalItems.set(abonnements.length);
    });
  }

  onPageChange(event: PageEvent) {
    this.pageIndex.set(event.pageIndex);
    this.pageSize.set(event.pageSize);
  }

  getPaginatedData(): Abonnement[] {
    const start = this.pageIndex() * this.pageSize();
    return this.filteredAbonnements().slice(start, start + this.pageSize());
  }

  openAddDialog() {
    const dialogRef = this.dialog.open(AbonnementFormComponent, {
      width: '600px',
      data: { mode: 'create' }
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        this.loadAbonnements();
      }
    });
  }

  openEditDialog(abonnement: Abonnement) {
    const dialogRef = this.dialog.open(AbonnementFormComponent, {
      width: '600px',
      data: { mode: 'edit', abonnement }
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        this.loadAbonnements();
      }
    });
  }

  openDeleteDialog(abonnement: Abonnement) {
    const dialogRef = this.dialog.open(ConfirmationDialogComponent, {
      width: '400px',
      data: {
        title: 'Delete Plan',
        message: `Are you sure you want to delete the "${abonnement.name}" plan? Companies currently subscribed will be affected.`,
        confirmText: 'Delete',
        confirmColor: 'warn'
      }
    });

    dialogRef.afterClosed().subscribe((result: any) => {
      if (result) {
        this.abonnementService.delete(abonnement.id).subscribe(() => {
          this.loadAbonnements();
        });
      }
    });
  }

  getFeatureSummary(features: string[]): string {
    return features.slice(0, 2).join(', ') + (features.length > 2 ? '...' : '');
  }
}
