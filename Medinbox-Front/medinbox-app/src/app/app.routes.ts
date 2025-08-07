import { Routes } from '@angular/router';
import { EquipmentListComponent } from './features/equipment/components/equipment-list/equipment-list.component';

export const routes: Routes = [
  { path: '', redirectTo: 'equipment', pathMatch: 'full' }, 
  { path: 'equipment', component: EquipmentListComponent },
  {
    path: 'equipment/add',
    loadComponent: () =>
      import('./features/equipment/components/equipment-form/equipment-form.component')
        .then(m => m.EquipmentFormComponent)
  }
];