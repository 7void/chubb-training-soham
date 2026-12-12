import { Injectable, signal, computed } from '@angular/core';
import { Product } from './product';

export interface CartItem extends Product {
  quantity: number;
}

@Injectable({
  providedIn: 'root'
})
export class CartService {

  cartItems = signal<CartItem[]>([]);

  cartCount = computed(() =>
    this.cartItems().reduce(
      (total, item) => total + item.quantity,
      0
    )
  );

  totalPrice = computed(() =>
    this.cartItems().reduce(
      (total, item) => total + item.price * item.quantity,
      0
    )
  );

  addToCart(product: Product) {

    const existingItem = this.cartItems().find(
      item => item.id === product.id
    );

    if (existingItem) {
      this.increaseQuantity(product.id);
    } else {
      this.cartItems.update(items => [
        ...items,
        { ...product, quantity: 1 }
      ]);
    }
  }

  increaseQuantity(id: number) {
    this.cartItems.update(items =>
      items.map(item =>
        item.id === id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      )
    );
  }

  decreaseQuantity(id: number) {
    this.cartItems.update(items =>
      items
        .map(item =>
          item.id === id
            ? { ...item, quantity: item.quantity - 1 }
            : item
        )
        .filter(item => item.quantity > 0)
    );
  }

  removeItem(id: number) {
    this.cartItems.update(items =>
      items.filter(item => item.id !== id)
    );
  }

  clearCart() {
    this.cartItems.set([]);
  }
}