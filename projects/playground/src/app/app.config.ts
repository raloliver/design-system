/*
 * File: app.config.ts
 * Project: @amde/design-system
 * Created: Monday, November 30th 2026, 11:05:57 am
 * Last Modified: Monday, November 30th 2026, 2:17:45 pm
 * Copyright © 2026 AMDE Agência
 */

import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideRouter } from '@angular/router';

import { routes } from './app.routes';

export const appConfig: ApplicationConfig = {
  providers: [provideBrowserGlobalErrorListeners(), provideRouter(routes)],
};
