import { Component, inject } from '@angular/core';
import {
  Router,
  RouterLink,
  RouterLinkActive
} from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CartService } from '../services/cart';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [RouterLink, RouterLinkActive, FormsModule],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css'
})
export class Navbar {

  searchText = '';

  private router = inject(Router);

  cartService = inject(CartService);

  searchProducts() {
    this.router.navigate(['/products'], {
      queryParams: {
        search: this.searchText.trim() || null
      }
    });
  }
}