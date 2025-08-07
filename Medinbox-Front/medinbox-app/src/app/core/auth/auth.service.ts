import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';

@Injectable({ providedIn: 'root' })
export class AuthService {
  // private apiUrl = 'http://localhost:8082/api/Auth/login';
  // private readonly apiUrl = 'http://localhost:7016/api/Equipment';

  private apiUrl = environment.apiUrl + '/api/Auth/login';
  private tokenKey = 'jwt';

  constructor(private http: HttpClient) {}

  login(credentials: { username: string; password: string }): Observable<any> {
    return this.http.post<any>(this.apiUrl, credentials);
  }

  saveToken(token: string): void {
    localStorage.setItem(this.tokenKey, token);
  }

  logout(): void {
    localStorage.removeItem(this.tokenKey);
  }

  getToken(): string | null {
    return localStorage.getItem(this.tokenKey);
  }

  getUserRole(): string | null {
    const token = this.getToken();
    if (!token) return null;

    try {
      const payload = token.split('.')[1]; 
      const decoded = JSON.parse(atob(payload));

      console.log('Payload décodé :', decoded);
      return decoded['http://schemas.microsoft.com/ws/2008/06/identity/claims/role'] || null;
    } catch (e) {
      console.error('Erreur de décodage du token JWT :', e);
      return null;
    }
  }
}
