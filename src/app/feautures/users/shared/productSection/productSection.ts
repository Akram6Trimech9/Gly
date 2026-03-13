/**
 * EXAMPLE — Products section using the same modal for multiple products
 *
 * Shows how any component can reuse <app-order-modal>
 * by just swapping the [product] input.
 */

import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { DOCUMENT } from '@angular/common';
import { OrderModalComponent, OrderProduct, OrderSubmitEvent } from '../../../../shared/components/modal/OrderModal/OrderModal';
 

@Component({
  selector: 'app-products-section',
  standalone: true,
  imports: [OrderModalComponent],
  template: `
    <section class="products-section">
      <div class="container">

        <div class="row g-4">
          @for (product of products; track product.name) {
            <div class="col-md-6 col-lg-3">
              <div class="product-card">
                <img [src]="product.imageSrc" [alt]="product.imageAlt" />
                <h6>{{ product.name }}</h6>
                <div class="product-price">{{ product.price }} {{ product.currency }}</div>
                <button class="btn-add-cart" (click)="openModal(product)">
                  Commander
                </button>
              </div>
            </div>
          }
        </div>

      </div>
    </section>

    <!-- One modal instance, fed with the selected product -->
    @if (isModalOpen()) {
      <app-order-modal
        [product]="selectedProduct()!"
        (closed)="onModalClosed()"
        (orderSubmitted)="onOrderSubmitted($event)"
      />
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ProductsSectionComponent {

  private readonly document = inject(DOCUMENT);

  isModalOpen   = signal(false);
  selectedProduct = signal<OrderProduct | null>(null);

  products: OrderProduct[] = [
    {
      name: 'Glysolid Cream 250ml',
      brand: 'GLYSOLID',
      size: '250 ml',
      price: 25,
      oldPrice: 35,
      currency: 'TND',
      origin: '🇩🇪 Made in Germany',
      imageSrc: 'assets/img/250.png',
    },
    {
      name: 'Glysolid Cream 500ml',
      brand: 'GLYSOLID',
      size: '500 ml',
      price: 39,
      oldPrice: 55,
      currency: 'TND',
      origin: '🇩🇪 Made in Germany',
      imageSrc: 'assets/img/500.png',
    },
    {
      name: 'Glysolid Hand Cream',
      brand: 'GLYSOLID',
      size: '100 ml',
      price: 15,
      currency: 'TND',
      origin: '🇩🇪 Made in Germany',
      imageSrc: 'assets/img/hand.png',
    },
    {
      name: 'Glysolid Rose Formula',
      brand: 'GLYSOLID',
      size: '250 ml',
      price: 28,
      oldPrice: 38,
      currency: 'TND',
      origin: '🇩🇪 Made in Germany',
      imageSrc: 'assets/img/rose.png',
    },
  ];

  openModal(product: OrderProduct): void {
    this.selectedProduct.set(product);
    this.isModalOpen.set(true);
    this.document.body.style.overflow = 'hidden';
  }

  onModalClosed(): void {
    this.isModalOpen.set(false);
    this.document.body.style.overflow = '';
  }

  onOrderSubmitted(event: OrderSubmitEvent): void {
    console.log('Order placed:', event);
    // → call your API / WhatsApp service here
  }
}