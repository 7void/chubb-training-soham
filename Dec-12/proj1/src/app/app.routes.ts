import { Routes } from '@angular/router';
import { Home } from './home/home';
import { Employees } from './employees/employees';
import { About } from './about/about';
import { EmployeeDetails } from './employee-details/employee-details';
import { Notfound } from './notfound/notfound';
import { Products } from './products/products';
import { ProductDetails } from './product-details/product-details';

export const routes: Routes = [
  // { path: '', component: Home },
  { path: 'employees', component: Employees },
  { path: 'employees/:id', component: EmployeeDetails },
  { path: 'about', component: About },
  
  { path: '', redirectTo: 'products', pathMatch: 'full' },
  { path: 'products', component: Products },
  { path: 'product-details/:id/:name', component: ProductDetails },
  { path: 'product-details/:id', component: ProductDetails },
  { path: 'product-details', component: ProductDetails },

  { path: '**', component: Notfound }


];