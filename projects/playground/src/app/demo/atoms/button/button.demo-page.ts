/*
 * File: button.demo-page.ts
 * Project: playground
 * Created: Sunday, November 30th 2026
 * Last Modified: Sunday, November 30th 2026
 * Copyright © 2026 AMDE Agência
 *
 * Demo page for src/app/atoms/button. Seeded by
 * scripts/generate-playground-pages.mjs, then enriched by hand — the
 * generator never overwrites an existing page.
 */

import { ChangeDetectionStrategy, Component } from '@angular/core';
import { Button } from '@design-system/atoms/button/button';

@Component({
  selector: 'playground-button-demo',
  changeDetection: ChangeDetectionStrategy.OnPush,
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
