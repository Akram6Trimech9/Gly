import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'app-navbar',
  imports: [],
  template: `<div class="navbar-wrap">
    <div class="container">
        <nav class="main-nav">
            <a href="#" class="navbar-brand-logo">
                <img src="assets/img/logo.png" alt="">
            </a>
                <a href="#" class="logo">
                <img width="80" src="assets/img/tahri.jpeg" alt="">
            </a>
        </nav>
    </div>
</div>`,
  styleUrl: './navBar.css',
})
export class NavBar { }
