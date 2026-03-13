import {
  ChangeDetectionStrategy,
  Component,
  EventEmitter,
  inject,
  Input,
  OnDestroy,
  Output,
  signal,
} from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule, DOCUMENT } from '@angular/common';

export interface OrderProduct {
  name: string;
  brand?: string;
  size?: string;
  price: number;
  oldPrice?: number;
  currency?: string;
  origin?: string;
  imageSrc: string;
  imageAlt?: string;
}

export interface OrderFormData {
  firstName: string;
  lastName: string;
  phone: string;
  address: string;
}

export interface OrderSubmitEvent {
  product: OrderProduct;
  form: OrderFormData;
}

@Component({
  selector: 'app-order-modal',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './OrderModal.html',
  styleUrl: './OrderModal.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class OrderModalComponent implements OnDestroy {

  private readonly document = inject(DOCUMENT);

  /* ── Inputs ── */
  @Input({ required: true }) product!: OrderProduct;
  @Input() shippingCost: number = 0;
  @Input() shippingLabel: string = 'Gratuite';

  /* ── Outputs ── */
  @Output() closed = new EventEmitter<void>();
  @Output() orderSubmitted = new EventEmitter<OrderSubmitEvent>();

  /* ── Internal state ── */
  isSubmitted = signal(false);

  form: OrderFormData = {
    firstName: '',
    lastName: '',
    phone: '',
    address: '',
  };

  /* ── Computed helpers ── */
  get currency(): string {
    return this.product.currency ?? 'TND';
  }

  get discount(): number | null {
    if (!this.product.oldPrice) return null;
    return Math.round(100 - (this.product.price / this.product.oldPrice) * 100);
  }

  get total(): number {
    return this.product.price + this.shippingCost;
  }

  get isFormValid(): boolean {
    return !!(
      this.form.firstName.trim() &&
      this.form.lastName.trim() &&
      this.form.phone.trim() &&
      this.form.address.trim()
    );
  }

  /* ── Methods ── */
  onOverlayClick(event: MouseEvent): void {
    if ((event.target as HTMLElement).classList.contains('om-overlay')) {
      this.close();
    }
  }

  close(): void {
    this.document.body.style.overflow = '';
    this.closed.emit();
    this.reset();
  }

  submit(): void {
    if (!this.isFormValid) return;
    this.orderSubmitted.emit({ product: this.product, form: { ...this.form } });
    this.isSubmitted.set(true);
    setTimeout(() => this.close(), 3200);
  }

  private reset(): void {
    this.form = { firstName: '', lastName: '', phone: '', address: '' };
    this.isSubmitted.set(false);
  }

  ngOnDestroy(): void {
    this.document.body.style.overflow = '';
  }
}