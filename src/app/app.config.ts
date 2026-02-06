import { ApplicationConfig } from '@angular/core';
import { provideRouter } from '@angular/router';
import { routes } from './app.routes'; // Importa le rotte create sopra

export const appConfig: ApplicationConfig = {
  providers: [
    provideRouter(routes)
  ]
};