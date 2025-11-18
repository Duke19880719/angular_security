import {Injectable} from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class CsefGetValueService {
  private HeaderValue: string | null = null;  

  SetHeaderValueToken(value: string) {
    this.HeaderValue = value;
  }

  GetHeaderValueToken(): string | null {
    return this.HeaderValue;
  }
}