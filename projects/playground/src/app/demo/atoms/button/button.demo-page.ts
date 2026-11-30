/*
 * File: button.demo-page.ts
 * Project: @amde/design-system
 * Created: Monday, November 30th 2026, 11:22:46 am
 * Last Modified: Monday, November 30th 2026, 4:02:30 pm
 * Copyright © 2026 AMDE Agência
 *
 * Demo page for src/app/atoms/button. Seeded by
 * scripts/generate-playground-pages.mjs, then enriched by hand — the
 * generator never overwrites an existing page.
 */

import { Component } from '@angular/core';
import { Button } from '@design-system/atoms/button/button';

@Component({
  selector: 'playground-button-demo',
  imports: [Button],
  templateUrl: './button.demo-page.html',
  styleUrl: './button.demo-page.scss',
})
export class ButtonDemoPage {
  protected readonly variants = [
    'primary',
    'secondary',
    'outline',
    'info',
    'danger',
    'success',
    'warning',
  ] as const;

  protected readonly sizes = ['sm', 'md', 'lg', 'xl'] as const;

  protected readonly icons = [
    'plus',
    'minus',
    'check',
    'x',
    'arrow-right',
    'arrow-left',
    'download',
    'upload',
    'trash',
    'edit',
    'eye',
    'heart',
    'star',
    'search',
    'menu',
    'close',
    'settings',
  ] as const;

  protected onPressed(message: string): void {
    console.log(`[playground] atoms/button: ${message}`);
  }
}
