import { Routes } from '@angular/router';

import { Home } from './home/home';
import { Products } from './products/products';
import { About } from './about/about';
import { Contact } from './contact/contact';
import { Cart } from './cart/cart';
import { Payment } from './payment/payment';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'home',
    pathMatch: 'full'
  },
  {
    path: 'home',
    component: Home
  },
  {
    path: 'products',
    component: Products
  },
  {
    path: 'about',
    component: About
  },
  {
    path: 'contact',
    component: Contact
  },
  {
    path: 'cart',
    component: Cart
  },
  {
    path: 'payment',
    component: Payment
  },
  {
    path: '**',
    redirectTo: 'home'
  }
];