import { Injectable, Inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable } from 'rxjs';
import { map, catchError } from 'rxjs/operators';
import { of } from 'rxjs';

interface User {
  username: string;
  userId: number;
}

@Injectable({
  providedIn: 'root'  
})
export class AuthService {
  private apiUrl = 'http://localhost:8080/api/auth';
  private currentUserSubject = new BehaviorSubject<User | null>(null);
  public currentUser$ = this.currentUserSubject.asObservable();

  constructor(
    @Inject(PLATFORM_ID) private platformId: Object,
    private http: HttpClient
  ) {
    if (isPlatformBrowser(this.platformId)) {
      const savedUser = localStorage.getItem('currentUser');
      if (savedUser) {
        try {
          this.currentUserSubject.next(JSON.parse(savedUser));
        } catch (e) {
          localStorage.removeItem('currentUser');
        }
      }
    }
  }

  login(username: string, password: string): Observable<boolean> {
    console.log('=== AUTH SERVICE LOGIN ===');
    console.log('API URL:', this.apiUrl);
    console.log('Sending login request with:', { username, password });
    
    return this.http.post<any>(
          `${this.apiUrl}/login`,
          { username, password },
          { headers: { 'Content-Type': 'application/json' } }
      )
      .pipe(
        map(response => {
          console.log('Login response received:', response);
          if (response && response.username && response.userId) {
            console.log('Valid response, creating user object');
            const user: User = {
              username: response.username,
              userId: response.userId
            };
            if (isPlatformBrowser(this.platformId)) {
              localStorage.setItem('currentUser', JSON.stringify(user));
              console.log('User saved to localStorage');
            }
            this.currentUserSubject.next(user);
            return true;
          }
          console.log('Invalid response format');
          return false;
        }),
        catchError(error => {
          console.error('Login HTTP error:', error);
          console.error('Error status:', error.status);
          console.error('Error message:', error.message);
          return of(false);
        })
      );
  }

  logout(): void {
    if (isPlatformBrowser(this.platformId)) {
      localStorage.removeItem('currentUser');
    }
    this.currentUserSubject.next(null);
  }

  isLoggedIn(): boolean {
    return this.currentUserSubject.value !== null;
  }

  getCurrentUser(): User | null {
    return this.currentUserSubject.value;
  }

  getCurrentUserId(): number | null {
    const user = this.getCurrentUser();
    return user ? user.userId : null;
  }
}