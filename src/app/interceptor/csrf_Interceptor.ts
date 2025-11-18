import {HttpInterceptorFn } from "@angular/common/http";
import { inject } from '@angular/core';
import { CsefGetValueService } from '../service/csef_get_value_service';

// 自動帶入header
export const csrfInterceptor: HttpInterceptorFn = 
(req, next) => {
    let csefGetValueService = inject(CsefGetValueService);
    let csrfToken = csefGetValueService.GetHeaderValueToken();
    console.log('csefGetValueService.GetHeaderValueToken():', csefGetValueService.GetHeaderValueToken());
    // console.log('Interceptor - CSRF Token from getcookie_func:', csrfToken);
    
    if (csrfToken && ['POST', 'PUT', 'DELETE', 'PATCH' ].includes(req.method)  ) {
        req = req.clone({
            setHeaders: {
                'XSRF-TOKEN': csrfToken
            },withCredentials: true
        });
    }
    else if (['GET', 'HEAD' ].includes(req.method)) {
        req = req.clone({
           withCredentials: true
        });
    }

    // function getCookie(name: string): string | null {
    //     const cookies = document.cookie.split('; ');
    
    //     for (const cookie of cookies) {
    //         const [cookieName, ...cookieValueParts] = cookie.split('=');
            
    //         if (cookieName === name) {
    //             return cookieValueParts.join('='); // 處理值中可能包含 '=' 的情況
    //         }
    //     }
        
    //     return null;  
    // }

    return next(req);
}