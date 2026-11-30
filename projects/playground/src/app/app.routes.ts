/*
 * File: app.routes.ts
 * Project: @amde/design-system
 * Created: Monday, November 30th 2026, 11:05:57 am
 * Last Modified: Monday, November 30th 2026, 2:18:07 pm
 * Copyright © 2026 AMDE Agência
 */

import { Routes } from '@angular/router';

import { demoRoutes } from './demo/demo.routes';
import { HomePage } from './demo/home/home.page';

export const routes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'home' },
  { path: 'home', component: HomePage, title: 'Playground' },
  ...demoRoutes,
  { path: '**', redirectTo: 'home' },
];
