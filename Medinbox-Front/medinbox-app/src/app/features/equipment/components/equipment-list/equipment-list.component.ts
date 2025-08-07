import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TableModule } from 'primeng/table';
import { AuthService } from '../../../../core/auth/auth.service';
import { EquipmentService, Equipment } from '../../services/equipment.service';
import { RouterModule } from '@angular/router';
import { WebSocketService } from '../../../../core/websocket/websocket.service';
import { ToastModule } from 'primeng/toast';
import { MessageService } from 'primeng/api';
import { ButtonModule } from 'primeng/button';
import {  ProgressSpinnerModule } from 'primeng/progressspinner';


type AppRole = 'Reader' | 'Writer' | 'ReaderWriter';

interface RolePermissions {
  read: boolean;
  write: boolean;
}

const ROLE_PERMISSIONS: Record<AppRole, RolePermissions> = {
  Reader: { read: true, write: false },
  Writer: { read: true, write: true },
  ReaderWriter: { read: true, write: true }
};

function isAppRole(role: string): role is AppRole {
  return role in ROLE_PERMISSIONS;
}

@Component({
  selector: 'app-equipment-list',
  standalone: true,
  imports: [CommonModule, TableModule, RouterModule, ToastModule,ButtonModule, ProgressSpinnerModule ],
  templateUrl: './equipment-list.component.html',
  styleUrls: ['./equipment-list.component.scss'],
})
export class EquipmentListComponent implements OnInit {
  equipments: Equipment[] = [];
  currentRole: AppRole | null = null;
  highlightedId: number | null = null;
  permissions: RolePermissions = { read: false, write: false };
  totalRecords = 0;
loading = false;

  constructor(
    private equipmentService: EquipmentService,
    private authService: AuthService,
    private wsService: WebSocketService,
    private messageService: MessageService
  ) {}

  ngOnInit(): void {
    const role = this.authService.getUserRole();
    
    if (role && isAppRole(role)) {
      this.currentRole = role;
      this.permissions = ROLE_PERMISSIONS[role];
    }

    if (this.permissions.read) {
      this.loadEquipmentsLazy({ first: 0, rows: 5 });
      this.setupWebSocket();
    }
  }

  private loadEquipments(): void {
    this.equipmentService.getEquipments().subscribe({
      next: (equipments) => {
        console.log(equipments);
        this.equipments = equipments;
      },
      error: (err) => console.error('Erreur de chargement:', err)
    });
  }


loadEquipmentsLazy(event: any): void {
  this.loading = true;

  const page = Math.floor(event.first / event.rows) + 1;
  const pageSize = event.rows;

  const sortField = event.sortField || 'createdAt';
  const sortOrder = event.sortOrder === 1 ? 'asc' : 'desc';

  this.equipmentService.getEquipmentsPaged(page, pageSize, sortField, sortOrder).subscribe({
    next: (response) => {
      this.equipments = response.data.items;
      this.totalRecords = response.data.totalCount;
      this.loading = false;
    },
    error: (err) => {
      console.error('Erreur de pagination :', err);
      this.loading = false;
    }
  });
}

  private setupWebSocket(): void {
  this.wsService.equipmentUpdates$.subscribe((newEquipment) => {
    const alreadyExists = this.equipments.some(e => e.id === newEquipment.id);
    if (alreadyExists) return;

    this.equipments.unshift(newEquipment);
    this.highlightEquipment(newEquipment.id);
    this.showToast(newEquipment);
  });
}

  private highlightEquipment(id: number): void {
    this.highlightedId = id;
    setTimeout(() => this.highlightedId = null, 3000);
  }

  private showToast(equipment: Equipment): void {
    this.messageService.add({
      severity: 'info',
      summary: 'Nouvel équipement',
      detail: `${equipment.name} ajouté`,
      life: 3000
    });
  }

  getStatusClass(status: string): string {
    switch (status?.toLowerCase()) {
      case 'available': return 'status-available';
      case 'in use': return 'status-inuse';
      case 'maintenance': return 'status-maintenance';
      default: return '';
    }
  }

  getRoleColor(): string {
    if (!this.currentRole) return '#6c757d';
    
    const colors: Record<AppRole, string> = {
      Reader: '#007bff',
      Writer: '#fd7e14',
      ReaderWriter: '#28a745'
    };
    
    return colors[this.currentRole];
  }
}