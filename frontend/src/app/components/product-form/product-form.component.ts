import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, ActivatedRoute, RouterLink } from '@angular/router';
import { ProductService, Product } from '../../services/product.service';

@Component({
  selector: 'app-product-form',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './product-form.component.html'
})
export class ProductFormComponent implements OnInit {
  private productService = inject(ProductService);
  private router = inject(Router);
  private route = inject(ActivatedRoute);

  product: Product = { name: '', price: 0, description: '' };
  isEdit = false;
  loading = false;
  error = '';

  ngOnInit() {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.isEdit = true;
      this.productService.getProduct(id).subscribe({
        next: (p) => this.product = p,
        error: () => this.error = 'Failed to load product details'
      });
    }
  }

  onSubmit() {
    this.loading = true;
    const request = this.isEdit && this.product.id
      ? this.productService.updateProduct(this.product.id, this.product)
      : this.productService.createProduct(this.product);

    request.subscribe({
      next: () => this.router.navigate(['/products']),
      error: (err) => {
        this.error = 'Failed to save product';
        this.loading = false;
      }
    });
  }
}
