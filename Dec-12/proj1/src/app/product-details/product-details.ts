import { CurrencyPipe } from '@angular/common';
import { Component, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { map } from 'rxjs';
import { PRODUCTS } from '../products';

@Component({
  selector: 'app-product-details',
  standalone: true,
  imports: [CurrencyPipe, RouterLink],
  template: `
    @if (product(); as item) {
      <h2>{{ item.name }}</h2>
      <p>Product ID: {{ item.id }}</p>
      <p>Price: {{ item.price | currency:'INR':'symbol':'1.0-0' }}</p>
    } @else {
      <h2>Product not found</h2>
    }

    <a routerLink="/products">Back to products</a>
  `,
})
export class ProductDetails {
  private readonly route = inject(ActivatedRoute);

  readonly product = toSignal(
    this.route.paramMap.pipe(
      map(params => {
        const id = params.get('id');
        return PRODUCTS.find(product => String(product.id) === id);
      }),
    ),
  );
}