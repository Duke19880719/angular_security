import { ApplicationConfig, provideBrowserGlobalErrorListeners, provideZonelessChangeDetection, } from '@angular/core';
import { provideRouter } from '@angular/router';

import { routes } from './app.routes';
import { provideHttpClient, withXsrfConfiguration, withInterceptors } from '@angular/common/http';
import { csrfInterceptor } from './interceptor/csrf_Interceptor';



// // 初始化函數
// function initializeCsrf(http: HttpClient) {
//   return () => {
//     console.log('🚀 應用初始化：取得 CSRF token');
//     return lastValueFrom(
//       http.get<{ token: string }>('https://localhost:5275/Security/GetToken', {
//         withCredentials: true
//       })
//     ).then(response => {
//       console.log('✅ CSRF token 已取得:', response.token);
//       // Token 已經存在 cookie 中，不需要額外處理
//     }).catch(error => {
//       console.error('❌ 無法取得 CSRF token:', error);
//       // 可以決定是否要讓應用繼續啟動
//     });
//   };
// }

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideZonelessChangeDetection(),
    provideRouter(routes),
    provideHttpClient(
      withXsrfConfiguration({
        cookieName: 'XSRF-COOKIE',
        headerName: 'XSRF-TOKEN'
      }),
      withInterceptors([csrfInterceptor])
    )
  ]
};
