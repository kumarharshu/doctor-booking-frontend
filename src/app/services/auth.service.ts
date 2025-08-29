import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

// Interfaces for request payloads
interface LoginRequest {
  email: string;
  password: string;
}

interface SignupRequest {
  name: string;
  age: number;
  contact: string;
  email: string;
  password: string;
}

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  // Updated backend URL to match port 8081
  private baseUrl = 'http://localhost:8081';

  constructor(private http: HttpClient) { }

  // Login method
  login(data: LoginRequest): Observable<any> {
    return this.http.post(`${this.baseUrl}/login`, data);
  }

  // Signup method
  signup(data: SignupRequest): Observable<any> {
    return this.http.post(`${this.baseUrl}/signup`, data);
  }

  // Store token or patient info in localStorage
  setToken(token: string) {
    localStorage.setItem('token', token);
  }

  getToken(): string | null {
    return localStorage.getItem('token');
  }

  // Remove token / logout
  logout() {
    localStorage.removeItem('token');
  }
}
