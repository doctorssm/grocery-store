import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', redirectTo: 'grocery-list', pathMatch: 'full' },
  {
    path: 'grocery-list',
    loadChildren: () => import('./features/grocery-list/grocery-list.routes').then((m) => m.routes),
  },
];
