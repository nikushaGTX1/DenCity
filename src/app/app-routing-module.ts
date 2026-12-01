import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { HomePage } from './home/home';

const routes: Routes = [
  { path: '', component: HomePage },
  { path: 'prices', loadComponent: () => import('./prices/prices').then((m) => m.PricesPage) },
  { path: 'doctors', loadComponent: () => import('./doctors/doctors').then((m) => m.DoctorsPage) },
  {
    path: 'admin',
    loadComponent: () => import('./admin/admin').then((m) => m.AdminPage),
    title: 'DenCity — ადმინ პანელი',
  },
  { path: '**', redirectTo: '' },
];

@NgModule({
  imports: [RouterModule.forRoot(routes, { anchorScrolling: 'enabled', scrollPositionRestoration: 'enabled' })],
  exports: [RouterModule],
})
export class AppRoutingModule {}
