import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { firstValueFrom } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class Auth {
  private readonly http = inject(HttpClient);
  private readonly baseUrl = 'http://localhost:4000/api/auth';

  register(payload: { email: string; username: string; password: string }) {
    return firstValueFrom(this.http.post(`${this.baseUrl}/register`, payload));
  }

  login(payload: { username: string; password: string }) {
    return firstValueFrom(this.http.post(`${this.baseUrl}/login`, payload));
  }
}
