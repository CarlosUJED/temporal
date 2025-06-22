import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { HomeComponent } from './components/home/home.component';
import { AuthorizedComponent } from './components/authorized/authorized.component';

const routes: Routes = [
  // {
  //   path:'',
  //   component: HomeComponent
  // },
  {
    path:'authorized',
    component:AuthorizedComponent
  },
  {
    path:'',
    loadChildren: () =>
      import('mf-finanzas/ProductsModule').then(m => m.ProductsModule)
  },
  {
    path: 'payment',
    loadComponent: () =>
      import('mf-personal/PaymentComponent').then((c) => c.PaymentComponent),
  },
  {
    path:'**',
    redirectTo: '',
    pathMatch: 'full'
  }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
