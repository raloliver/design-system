/*
 * File: app.ts
 * Project: @amde/design-system
 * Created: Monday, November 30th 2026, 11:05:57 am
 * Last Modified: Monday, November 30th 2026, 2:18:27 pm
 * Copyright © 2026 AMDE Agência
 */

import { Component } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';

@Component({
  selector: 'playground-root',
  imports: [RouterLink, RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {}
