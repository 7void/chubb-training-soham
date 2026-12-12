import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { map } from 'rxjs';

export interface Product {
  id: number;
  title: string;
  price: number;
  thumbnail: string;
  rating: number;
  category: string;
  discountPercentage: number;
}

interface ProductResponse {
  products: Product[];
}

@Injectable({
  providedIn: 'root'
})
export class ProductService {

  private http = inject(HttpClient);

  private apiUrl = 'https://dummyjson.com/products';

  getProducts() {
    return this.http.get<ProductResponse>(
      this.apiUrl + '?limit=0'
    ).pipe(
      map(response =>
        response.products.map(product => ({
          ...product,
          price: Math.round(product.price * 85)
        }))
      )
    );
  }
}