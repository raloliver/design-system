/*
 * File: app.ts
 * Project: @amde/design-system
 * Created: Friday, August 28th 2026, 9:20:44 am
 * Last Modified: Monday, November 30th 2026, 2:56:41 pm
 * Copyright © 2026 AMDE Agência
 *
 * The demo gallery moved to the playground project (projects/playground);
 * this app is now only the component library host.
 */

import { Component, signal } from '@angular/core';

@Component({
  selector: 'ads-root',
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {
  protected readonly title = signal('design-system');
}
