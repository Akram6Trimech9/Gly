import { ChangeDetectionStrategy, Component } from '@angular/core';
import { NavBar } from '../../shared/components/navbar/navBar';
import { RouterModule } from '@angular/router';
import { Footer } from '../../shared/components/footer/footer';

@Component({
  selector: 'app-main-layout',
  imports: [NavBar, RouterModule, Footer],
  template: `
  <app-navbar></app-navbar>

<main class="content">
  <router-outlet></router-outlet>
</main>

<app-footer></app-footer>`,
  styleUrl: './mainLayout.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MainLayout { }
