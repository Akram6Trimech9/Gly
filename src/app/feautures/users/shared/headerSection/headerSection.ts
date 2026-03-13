import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { DOCUMENT } from '@angular/common';
import { OrderModalComponent, OrderProduct, OrderSubmitEvent } from '../../../../shared/components/modal/OrderModal/OrderModal';
 
@Component({
  selector: 'app-header-section',
  standalone: true,
  imports: [OrderModalComponent],
  templateUrl: './headerSection.html',
  styleUrl: './headerSection.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HeaderSectionComponent {

  private readonly document = inject(DOCUMENT);

  isModalOpen = signal(false);

  /** Product data passed into the modal via @Input() */
  product: OrderProduct = {
    name:     'Glysolid Glycerin Cream 250ml',
    brand:    'GLYSOLID',
    size:     '250 ml',
    price:    25,
    oldPrice: 35,
    currency: 'TND',
    origin:   '🇩🇪 Made in Germany',
    imageSrc: 'assets/img/250.png',
    imageAlt: 'Glysolid Cream 250ml',
  };

  openModal(): void {
    this.isModalOpen.set(true);
    this.document.body.style.overflow = 'hidden';
  }

  onModalClosed(): void {
    this.isModalOpen.set(false);
    this.document.body.style.overflow = '';
  }

  onOrderSubmitted(event: OrderSubmitEvent): void {
    console.log('New order:', event);
    // → send to your backend / WhatsApp API / etc.
  }
}