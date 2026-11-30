/*
 * File: home.page.ts
 * Project: @amde/design-system
 * Created: Monday, November 30th 2026, 11:24:36 am
 * Last Modified: Monday, November 30th 2026, 4:02:30 pm
 * Copyright © 2026 AMDE Agência
 *
 * Playground landing page. The component list comes from the generated
 * inventory.ts, so new demo pages appear here after `npm run playground:sync`.
 */

import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

import { DEMO_PAGES } from '../inventory';

@Component({
  selector: 'playground-home',
  imports: [RouterLink],
  templateUrl: './home.page.html',
  styleUrl: './home.page.scss',
})
export class HomePage {
  protected readonly pages = DEMO_PAGES;
  protected readonly tiers = ['atoms', 'molecules', 'organisms'] as const;

  protected pagesFor(tier: string) {
    return this.pages.filter((page) => page.tier === tier);
  }
}
