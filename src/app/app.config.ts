import { ApplicationConfig, provideZonelessChangeDetection   } from '@angular/core';
import { provideHttpClient, withInterceptors } from '@angular/common/http';
import { versionInterceptor } from './interceptors/api-version.interceptor';

export const appConfig: ApplicationConfig = {
  providers: [
    provideZonelessChangeDetection(),
    provideHttpClient(
      withInterceptors([versionInterceptor])
    )
  ]
};