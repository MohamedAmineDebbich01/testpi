import { Component, inject, signal, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators, FormArray } from '@angular/forms';
import { MatDialogModule, MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatSelectModule } from '@angular/material/select';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatChipsModule } from '@angular/material/chips';
import { FormsModule } from '@angular/forms';
import { AbonnementService } from '../../../../../../core/services/abonnement.service';
import { Abonnement } from '../../../../../../core/models/abonnement.model';

@Component({
  selector: 'app-abonnement-form',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    FormsModule,
    MatDialogModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatSelectModule,
    MatIconModule,
    MatProgressSpinnerModule,
    MatChipsModule
  ],
  templateUrl: './abonnement-form.component.html',
  styleUrl: './abonnement-form.component.scss'
})
export class AbonnementFormComponent implements OnInit {
  private fb = inject(FormBuilder);
  private abonnementService = inject(AbonnementService);
  private dialogRef = inject(MatDialogRef<AbonnementFormComponent>);
  private data = inject(MAT_DIALOG_DATA);

  form = this.fb.group({
    name: ['', [Validators.required, Validators.minLength(3)]],
    duration: [1, [Validators.required, Validators.min(1)]],
    price: [0, [Validators.required, Validators.min(0)]],
    description: [''],
    features: this.fb.array([]),
    status: ['active']
  });

  isLoading = signal(false);
  mode: 'create' | 'edit' = 'create';
  newFeature = signal('');

  ngOnInit() {
    this.mode = this.data.mode;
    if (this.mode === 'edit' && this.data.abonnement) {
      this.populateForm(this.data.abonnement);
    }
  }

  get featuresArray(): FormArray {
    return this.form.get('features') as FormArray;
  }

  populateForm(abonnement: Abonnement) {
    this.form.patchValue({
      name: abonnement.name,
      duration: abonnement.duration,
      price: abonnement.price,
      description: abonnement.description,
      status: abonnement.status
    });

    const featureArray = this.form.get('features') as FormArray;
    abonnement.features.forEach((feature: string) => {
      featureArray.push(this.fb.control(feature));
    });
  }

  addFeature() {
    const feature = this.newFeature().trim();
    if (feature) {
      this.featuresArray.push(this.fb.control(feature));
      this.newFeature.set('');
    }
  }

  removeFeature(index: number) {
    this.featuresArray.removeAt(index);
  }

  onSubmit() {
    if (this.form.invalid) {
      return;
    }

    this.isLoading.set(true);
    const formValue = this.form.value;

    const request = {
      name: formValue.name!,
      duration: formValue.duration!,
      price: formValue.price!,
      features: (formValue.features as string[]) || [],
      description: formValue.description || undefined,
      status: formValue.status as 'active' | 'inactive'
    };

    const operation$ = this.mode === 'create'
      ? this.abonnementService.create(request)
      : this.abonnementService.update(this.data.abonnement.id, request);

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
