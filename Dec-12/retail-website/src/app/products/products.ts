import {
  Component,
  inject,
  signal,
  computed
} from '@angular/core';

import { ActivatedRoute, Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { ProductService, Product } from '../services/product';
import { CartService } from '../services/cart';

@Component({
  selector: 'app-products',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './products.html',
  styleUrl: './products.css'
})
export class Products {

  private productService = inject(ProductService);

  private route = inject(ActivatedRoute);

  private router = inject(Router);

  cartService = inject(CartService);

  products = signal<Product[]>([]);

  searchText = signal('');

  selectedCategory = signal('');

  sortBy = signal('');

  loading = signal(true);

  error = signal(false);

  categories = computed(() => {
    return [
      ...new Set(
        this.products().map(product => product.category)
      )
    ].sort();
  });

  filteredProducts = computed(() => {

    const search = this.searchText().toLowerCase();

    const category = this.selectedCategory();

    let result = this.products().filter(product => {

      const matchesSearch =
        product.title.toLowerCase().includes(search) ||
        product.category.toLowerCase().includes(search);

      const matchesCategory =
        category === '' || product.category === category;

      return matchesSearch && matchesCategory;
    });

    if (this.sortBy() === 'low') {
      result.sort((a, b) => a.price - b.price);
    }

    if (this.sortBy() === 'high') {
      result.sort((a, b) => b.price - a.price);
    }

    if (this.sortBy() === 'rating') {
      result.sort((a, b) => b.rating - a.rating);
    }

    return result;
  });

  constructor() {

    this.route.queryParamMap.subscribe(params => {

      this.searchText.set(params.get('search') || '');

      this.selectedCategory.set(
        params.get('category') || ''
      );

    });

    this.productService.getProducts().subscribe({

      next: (data) => {
        this.products.set(data);
        this.loading.set(false);
      },

      error: () => {
        this.error.set(true);
        this.loading.set(false);
      }

    });
  }

  changeCategory(category: string) {

    this.router.navigate(['/products'], {
      queryParams: {
        category: category || null
      },
      queryParamsHandling: 'merge'
    });

  }

  clearFilters() {
    this.sortBy.set('');

    this.router.navigate(['/products']);
  }
}