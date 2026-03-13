import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { DOCUMENT } from '@angular/common';
import { LanguageService } from '../../../../core/services/language.service';
import { OrderModalComponent, OrderProduct, OrderSubmitEvent } from '../../../../shared/components/modal/OrderModal/OrderModal';

@Component({
  selector: 'app-home',
  imports: [OrderModalComponent],
  templateUrl: './home.html',
  styleUrl: './home.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Home {
  private readonly document = inject(DOCUMENT);
  readonly lang = inject(LanguageService);

  isModalOpen = signal(false);
  selectedProduct = signal<OrderProduct | null>(null);

  get t() {
    return this.lang.translations;
  }

  get isRTL(): boolean {
    return this.lang.isRTL;
  }

  products: OrderProduct[] = [
    {
      name: 'Glysolid Glycerin Cream (Tin)',
      nameAr: 'كريم جليسوليد الجليسرين (علبة)',
      brand: 'GLYSOLID',
      size: '250 ml',
      price: 25,
      oldPrice: 35,
      currency: 'TND',
      origin: 'Made in Germany',
      originAr: 'صنع في ألمانيا',
      imageSrc: 'assets/img/glysolid-tin.png',
      imageAlt: 'Glysolid Glycerin Cream Tin',
    },
    {
      name: 'Glysolid Glycerin Cream (Tube)',
      nameAr: 'كريم جليسوليد الجليسرين (أنبوب)',
      brand: 'GLYSOLID',
      size: '100 ml',
      price: 15,
      oldPrice: 20,
      currency: 'TND',
      origin: 'Made in Germany',
      originAr: 'صنع في ألمانيا',
      imageSrc: 'assets/img/glysolid-tube.png',
      imageAlt: 'Glysolid Glycerin Cream Tube',
    },
    {
      name: 'Glysolid Skin Balm (Hautbalsam)',
      nameAr: 'بلسم جليسوليد المكثف',
      brand: 'GLYSOLID',
      size: '250 ml',
      price: 30,
      oldPrice: 40,
      currency: 'TND',
      origin: 'Made in Germany',
      originAr: 'صنع في ألمانيا',
      imageSrc: 'assets/img/glysolid-balm.png',
      imageAlt: 'Glysolid Skin Balm Hautbalsam',
    },
  ];

  getProductName(product: OrderProduct): string {
    return this.isRTL && product.nameAr ? product.nameAr : product.name;
  }

  getProductOrigin(product: OrderProduct): string {
    return this.isRTL && product.originAr ? product.originAr : (product.origin || '');
  }

  getProductDescription(index: number): string {
    const descriptions = [
      { fr: this.t.glycerinCreamTinDesc, ar: this.t.glycerinCreamTinDesc },
      { fr: this.t.glycerinCreamTubeDesc, ar: this.t.glycerinCreamTubeDesc },
      { fr: this.t.skinBalmDesc, ar: this.t.skinBalmDesc },
    ];
    return descriptions[index]?.fr || '';
  }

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
    // Here you can send to your backend / WhatsApp API
  }
}
