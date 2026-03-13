import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { LanguageService } from '../../../core/services/language.service';

@Component({
  selector: 'app-footer',
  imports: [],
  template: `
    <footer class="footer" [class.rtl]="lang.isRTL" [dir]="lang.dir">
      <div class="container">
        <div class="footer-content">
          <div class="footer-brand">
            <span class="brand-name">GLYSOLID</span>
            <p>{{ lang.translations.footerDesc }}</p>
          </div>
          
          <div class="footer-links">
            <h6>{{ lang.translations.quickLinks }}</h6>
            <a href="#">{{ lang.translations.home }}</a>
            <a href="#products">{{ lang.translations.products }}</a>
            <a href="#">{{ lang.translations.aboutUs }}</a>
            <a href="#">{{ lang.translations.contactUs }}</a>
          </div>
          
          <div class="footer-contact">
            <h6>{{ lang.translations.getInTouch }}</h6>
            <p><i class="icon-loc"></i> Tunis, Tunisia</p>
            <p><i class="icon-phone"></i> +216 XX XXX XXX</p>
            <p><i class="icon-mail"></i> info&#64;glysolid.tn</p>
          </div>
        </div>
        
        <div class="footer-bottom">
          <span>&copy; 2026 Glysolid. {{ lang.translations.allRightsReserved }}</span>
        </div>
      </div>
    </footer>
  `,
  styleUrl: './footer.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Footer {
  readonly lang = inject(LanguageService);
}
