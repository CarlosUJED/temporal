import { UserComponent } from './../../../mf-finanzas/src/app/user/user.component';
import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AuthorizedComponent } from './components/authorized/authorized.component';
import { LogoutComponent } from './components/logout/logout.component';
import { HomeComponent } from './components/home/home.component';

const routes: Routes = [
  {
    path: '',
    component:HomeComponent
  },
  {
    path:'logout',
    component: LogoutComponent
  },
  {
    path:'authorized',
    component:AuthorizedComponent
  },
  {
    path: 'payment',
    loadComponent: () =>
      import('mf-personal/PaymentComponent').then((c) => c.PaymentComponent),
  },
  {
    path: 'user',
    loadComponent: () =>
      import('mf-finanzas/UserComponent').then((c) => c.UserComponent),
  },
  {
    path: 'admin',
    loadComponent: () =>
      import('mf-finanzas/AdminComponent').then((c) => c.AdminComponent),
  },
  {
    path:'',
    loadChildren: () =>
      import('mf-finanzas/ProductsModule').then(m => m.ProductsModule)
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
