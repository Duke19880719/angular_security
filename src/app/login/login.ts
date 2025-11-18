import { Component, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { CsefGetValueService } from '../service/csef_get_value_service';

// 為什麼 Angular 的 XSRF 不自動工作？
// Angular 的 withXsrfConfiguration 基於安全考量，預設只在同源請求時才自動加 XSRF header。
// 原因是：
// 同源請求通常是你自己的前後端架構
// 跨域請求可能涉及第三方 API，不應該自動傳送敏感的 CSRF token

// firstValueFrom() 會取 Observable 的第一個值，功能和 .toPromise() 類似
import { firstValueFrom } from 'rxjs';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './login.html',
  styleUrls: ['./login.css']
})
export class Login {
  private http: HttpClient = inject(HttpClient);
  private fb: FormBuilder = inject(FormBuilder);
  private csefGetValueService = inject(CsefGetValueService);
    // 存放後端回傳的 RequestToken
  // csrfRequestToken: string | null = null;

  loginForm = this.fb.group({
    username: [''],
    password: ['']
  });
 
// 要處理 取得的token 資料給攔截器，現在攔截器還沒取得到token
  async ngOnInit() {
    try{
            let response = await firstValueFrom(
            this.http.get<{ token: string }>('https://localhost:5275/Security/GetToken', { withCredentials: true })  
            );
            console.log("response.token :"+ response.token)
            this.csefGetValueService.SetHeaderValueToken(response.token);
        // this.csrfRequestToken = response.token;

        // console.log("csrfRequestToken :"+ this.csrfRequestToken);
        // console.log("all document.cookie :"+ document.cookie);
        

        // const xsrfCookie = document.cookie
        // .split('; ')
        // .find(row => row.startsWith('XSRF-COOKIE='))
        // ?.split('=')[1];

        // console.log('Cookie XSRF-COOKIE = ', xsrfCookie);
    }
    catch(error){
      console.error('Error fetching CSRF token', error);
    }
   
  }


  async onSubmit() {
      console.log('All cookies:', document.cookie);

      if(this.loginForm.invalid){
        return;
      }

      const headers: any = {};

      // if (this.csrfRequestToken) {
      // headers['XSRF-TOKEN'] = this.csrfRequestToken;  // Header 名稱是 XSRF-TOKEN
      // console.log('✅ Adding XSRF-TOKEN to headers:', this.csrfRequestToken.toString().substring(0, 20) + '...');
      // } else {
      // console.warn('⚠️ XSRF-COOKIE not found!');
      // }

      this.http.post('https://localhost:5275/Security/Login',
        this.loginForm.value,{ withCredentials: true})
         .subscribe(
            {
              next: (response) => {
                console.log('Login successful', response);
              },
              error: (error) => {
                console.error('Login failed', error);
              }
            }
          );
  }

  // private getCookie(name: string): string | null {
  //   const cookies = document.cookie.split('; ');
    
  //   for (const cookie of cookies) {
  //     const [cookieName, ...cookieValueParts] = cookie.split('=');
      
  //     if (cookieName === name) {
  //       return cookieValueParts.join('='); // 處理值中可能包含 '=' 的情況
  //     }
  //   }
    
  //   return null;
  // }

}
