import { Component, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { ProductService, Product } from '../services/product';
import { CartService } from '../services/cart';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [RouterLink, CommonModule],
  templateUrl: './home.html',
  styleUrl: './home.css'
})
export class Home {

  private productService = inject(ProductService);

  cartService = inject(CartService);

  products = signal<Product[]>([]);

  loading = signal(true);

  error = signal(false);

  categories = [
    { name: 'Smartphones', value: 'smartphones', icon: '📱' },
    { name: 'Laptops', value: 'laptops', icon: '💻' },
    { name: 'Beauty', value: 'beauty', icon: '💄' },
    { name: 'Fragrances', value: 'fragrances', icon: '🧴' },
    { name: 'Furniture', value: 'furniture', icon: '🛋️' },
    { name: 'Watches', value: 'mens-watches', icon: '⌚' },
    { name: 'Groceries', value: 'groceries', icon: '🛒' },
    { name: 'Shoes', value: 'mens-shoes', icon: '👟' }
  ];

  constructor() {
    this.productService.getProducts().subscribe({
      next: (data) => {
        this.products.set(
          data
            .sort((a, b) => b.rating - a.rating)
            .slice(0, 10)
        );

        this.loading.set(false);
      },
      error: () => {
        this.error.set(true);
        this.loading.set(false);
      }
    });
  }
}