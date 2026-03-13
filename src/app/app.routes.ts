import { Routes } from '@angular/router';
import { MainLayout } from './layout/mainLayout/mainLayout';
import { Home } from './feautures/users/components/home/home';

export const routes: Routes = [
      {
    path: '',
    component: MainLayout,
    children: [
      { path: '', component: Home },
    ]
  }
];
