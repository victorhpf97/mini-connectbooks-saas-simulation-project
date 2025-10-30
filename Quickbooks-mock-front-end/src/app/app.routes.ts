import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    redirectTo: '/accounting',
    pathMatch: 'full'
  },
  {
    path: 'accounting',
    loadComponent: () => import('./features/accounting-dashboard/accounting-dashboard.component')
      .then(m => m.AccountingDashboardComponent)
  }
];
