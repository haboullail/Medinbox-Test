import { ApplicationConfig } from '@angular/core';
import { provideRouter } from '@angular/router';
import { provideClientHydration } from '@angular/platform-browser';
import { HTTP_INTERCEPTORS, provideHttpClient, withInterceptors } from '@angular/common/http';
import { provideAnimations } from '@angular/platform-browser/animations';
import { importProvidersFrom } from '@angular/core';
import { TableModule } from 'primeng/table';
import { MessageService } from 'primeng/api';
import { routes } from './app.routes';
import { jwtInterceptor } from './core/auth/jwt.interceptor'; 

export const appConfig: ApplicationConfig = {
  providers: [
    provideRouter(routes),
    provideClientHydration(),
    provideHttpClient(withInterceptors([jwtInterceptor])), 
    provideAnimations(),
    importProvidersFrom(TableModule),
    provideAnimations(),
    MessageService
  ]
};
