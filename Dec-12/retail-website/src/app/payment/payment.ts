import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { CartService } from '../services/cart';

@Component({
  selector: 'app-payment',
  standalone: true,
  imports: [FormsModule, CommonModule, RouterLink],
  templateUrl: './payment.html',
  styleUrl: './payment.css'
})
export class Payment {

  cartService = inject(CartService);

  paymentMethod = 'UPI';

  orderPlaced = false;

  orderId = '';

  amountPaid = 0;

  makePayment() {

    if (this.cartService.cartCount() === 0) {
      return;
    }

    this.amountPaid = this.cartService.totalPrice();

    this.orderId = 'ORD' + Date.now();

    this.orderPlaced = true;

    this.cartService.clearCart();
  }
}