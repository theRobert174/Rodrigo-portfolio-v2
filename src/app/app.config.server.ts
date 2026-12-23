import { ApplicationConfig, mergeApplicationConfig } from '@angular/core';
import { provideRouter } from '@angular/router';
import { RenderMode, provideServerRendering, withRoutes } from '@angular/ssr';
import { App } from './app';
import { appConfig } from './app.config';

/**
 * Solo se usa al compilar: genera el HTML de `/` y `/en/`. El sitio no usa el router;
 * las rutas de aquí únicamente le dicen a Angular qué páginas prerenderizar.
 */
const serverConfig: ApplicationConfig = {
  providers: [
    provideRouter([
      { path: '', pathMatch: 'full', component: App },
      { path: 'en', component: App },
    ]),
    provideServerRendering(withRoutes([{ path: '**', renderMode: RenderMode.Prerender }])),
  ],
};

export const config = mergeApplicationConfig(appConfig, serverConfig);
