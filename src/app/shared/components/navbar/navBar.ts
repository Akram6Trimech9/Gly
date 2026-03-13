import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { LanguageService } from '../../../core/services/language.service';

@Component({
  selector: 'app-navbar',
  imports: [],
  template: `
    <div class="navbar-wrap" [class.rtl]="lang.isRTL" [dir]="lang.dir">
      <div class="container">
        <nav class="main-nav">
          <a href="#" class="navbar-brand-logo">
            <span class="brand-text">GLYSOLID</span>
          </a>
          
          <div class="nav-actions">
            <a href="#products" class="nav-link">{{ lang.translations.products }}</a>
            
            <button class="lang-toggle" (click)="lang.toggleLanguage()" [attr.aria-label]="'Switch language'">
              <span class="lang-flag">{{ lang.language() === 'fr' ? 'AR' : 'FR' }}</span>
              <span class="lang-text">{{ lang.language() === 'fr' ? 'العربية' : 'Francais' }}</span>
            </button>
          </div>
        </nav>
      </div>
    </div>
  `,
  styleUrl: './navBar.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class NavBar {
  readonly lang = inject(LanguageService);
}
