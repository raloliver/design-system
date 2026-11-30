/*
 * File: main.ts
 * Project: @amde/design-system
 * Created: Monday, November 30th 2026, 11:05:57 am
 * Last Modified: Monday, November 30th 2026, 2:19:21 pm
 * Copyright © 2026 AMDE Agência
 */

import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { App } from './app/app';

bootstrapApplication(App, appConfig).catch((err) => console.error(err));
