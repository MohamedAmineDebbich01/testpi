import { Component, inject, signal, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatDialogModule, MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatSelectModule } from '@angular/material/select';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { EntrepriseService } from '../../../../../core/services/entreprise.service';
import { Entreprise } from '../../../../../core/models/entreprise.model';

@Component({
  selector: 'app-entreprise-form',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatDialogModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatSelectModule,
    MatIconModule,
    MatProgressSpinnerModule
  ],
  templateUrl: './entreprise-form.component.html',
  styleUrl: './entreprise-form.component.scss'
})
export class EntrepriseFormComponent implements OnInit {
  private fb = inject(FormBuilder);
  private entrepriseService = inject(EntrepriseService);
  private dialogRef = inject(MatDialogRef<EntrepriseFormComponent>);
  private data = inject(MAT_DIALOG_DATA);

  form = this.fb.group({
    name: ['', [Validators.required, Validators.minLength(3)]],
    logo: [''],
    sector: ['', Validators.required],
    email: ['', [Validators.required, Validators.email]],
    phone: ['', Validators.required],
    address: ['', Validators.required],
    city: ['', Validators.required],
    country: ['', Validators.required],
    status: ['active']
  });

  isLoading = signal(false);
  mode: 'create' | 'edit' = 'create';
  sectors = [
    'Technology',
    'Finance',
    'Healthcare',
    'Retail',
    'Design',
    'Manufacturing',
    'Education',
    'Other'
  ];

  ngOnInit() {
    this.mode = this.data.mode;
    if (this.mode === 'edit' && this.data.entreprise) {
      this.populateForm(this.data.entreprise);
    }
  }

  populateForm(entreprise: Entreprise) {
    this.form.patchValue({
      name: entreprise.name,
      logo: entreprise.logo,
      sector: entreprise.sector,
      email: entreprise.contact.email,
      phone: entreprise.contact.phone,
      address: entreprise.contact.address,
      city: entreprise.contact.city,
      country: entreprise.contact.country,
      status: entreprise.status
    });
  }

  onSubmit() {
    if (this.form.invalid) {
      return;
    }

    this.isLoading.set(true);
    const formValue = this.form.value;

    const request = {
      name: formValue.name!,
      logo: formValue.logo || undefined,
      sector: formValue.sector!,
      contact: {
        email: formValue.email!,
        phone: formValue.phone!,
        address: formValue.address!,
        city: formValue.city!,
        country: formValue.country!
      },
      status: formValue.status as 'active' | 'inactive'
    };

    const operation$ = this.mode === 'create'
      ? this.entrepriseService.create(request)
      : this.entrepriseService.update(this.data.entreprise.id, request);

    operation$.subscribe({
      next: () => {
        this.isLoading.set(false);
        this.dialogRef.close(true);
      },
      error: (error: any) => {
        console.error('Error:', error);
        this.isLoading.set(false);
      }
    });
  }

  onCancel() {
    this.dialogRef.close(false);
  }
}
