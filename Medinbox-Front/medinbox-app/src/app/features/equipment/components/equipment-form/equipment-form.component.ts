import { Component, EventEmitter, Output } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { Equipment, EquipmentService } from '../../services/equipment.service';
import { MessageService } from 'primeng/api';
import { Router } from '@angular/router';
import {
  CommonModule
} from '@angular/common';
import {
  FormsModule,
  ReactiveFormsModule
} from '@angular/forms';
import {
  InputTextModule
} from 'primeng/inputtext';
import {
  DropdownModule
} from 'primeng/dropdown';
import {
  ButtonModule
} from 'primeng/button';
import {
  ToastModule
} from 'primeng/toast';

@Component({
  selector: 'app-equipment-form',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    InputTextModule,
    DropdownModule,
    ButtonModule,
    ToastModule
  ],
  providers: [MessageService],
  templateUrl: './equipment-form.component.html',
  styleUrls: ['./equipment-form.component.scss']
})
export class EquipmentFormComponent {
  @Output() cancel = new EventEmitter<void>();
  @Output() saved = new EventEmitter<void>();

  equipmentForm = this.fb.group({
    name: ['', Validators.required],
    location: ['', Validators.required],
    status: ['', Validators.required]
  });

  statuses = [
    { label: 'Available', value: 'available' },
    { label: 'in use', value: 'in use' },
    { label: 'Maintenance', value: 'maintenance' }
  ];

  constructor(
    private fb: FormBuilder,
    private equipmentService: EquipmentService,
    private messageService: MessageService,
    private router: Router
  ) {}

 onSubmit() {
  if (this.equipmentForm.valid) {
    const payload = this.equipmentForm.value as {
      name: string;
      location: string;
      status: string;
    };

    console.log('Payload prêt à être envoyé :', payload);

    this.equipmentService.addEquipment(payload).subscribe({
      next: () => {
        this.messageService.add({ severity: 'success', summary: 'Success', detail: 'Equipment added' });

        this.equipmentForm.reset({
          name: '',
          location: '',
          status: 'active'
        });

        setTimeout(() => {
          this.router.navigate(['/equipment']);
        }, 1000);
      },
      error: (error) => {
        const detail = error?.error?.message || 'Failed to add equipment';
        console.error('Erreur API :', error);

        this.messageService.add({
          severity: 'error',
          summary: 'Error',
          detail
        });
      }
    });
  } else {
    this.messageService.add({ severity: 'warn', summary: 'Validation', detail: 'Please fill all fields' });
  }
}
  onCancel(): void {
    this.router.navigate(['/']);
  }
}
