import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { ProductService, Product } from '../../services/product.service';
import { OrderService } from '../../services/order.service';

@Component({
  selector: 'app-order-form',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './order-form.component.html'
})
export class OrderFormComponent implements OnInit {
  private productService = inject(ProductService);
  private orderService = inject(OrderService);
  private router = inject(Router);

  products: Product[] = [];
  selectedProducts: Set<string> = new Set();
  totalAmount = 0;
  
  loading = true;
  submitting = false;
  error = '';

  ngOnInit() {
    this.productService.getProducts().subscribe({
      next: (data) => {
        this.products = data;
        this.loading = false;
      },
      error: (err) => {
        this.error = 'Failed to load products';
        this.loading = false;
      }
    });
  }

  toggleProduct(product: Product) {
    if (this.selectedProducts.has(product.id!)) {
      this.selectedProducts.delete(product.id!);
      this.totalAmount -= product.price;
    } else {
      this.selectedProducts.add(product.id!);
      this.totalAmount += product.price;
    }
  }

  onSubmit() {
    if (this.selectedProducts.size === 0) return;
    
    this.submitting = true;
    this.error = '';

    const orderData = {
      productIds: Array.from(this.selectedProducts),
      totalAmount: this.totalAmount
    };

    this.orderService.createOrder(orderData).subscribe({
      next: (order) => {
        alert('Order placed successfully! Order ID: ' + order.orderId);
        this.router.navigate(['/orders']);
      },
      error: (err) => {
        this.error = 'Failed to place order';
        this.submitting = false;
      }
    });
  }
}
