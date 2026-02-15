import { Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { BehaviorSubject, Observable, of, throwError } from 'rxjs';
import { delay, tap } from 'rxjs/operators';
import { LoginCredentials, RegisterData, AuthResponse, User, ForgotPasswordRequest } from '../models/auth.models';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private currentUserSubject: BehaviorSubject<User | null>;
  public currentUser$: Observable<User | null>;
  private currentModeSubject: BehaviorSubject<'trainer' | 'learner' | 'admin'>;
  public currentMode$: Observable<'trainer' | 'learner' | 'admin'>;
  private tokenKey = 'skillio_auth_token';
  private userKey = 'skillio_user';
  private modeKey = 'skillio_mode';

  constructor(private router: Router) {
    // Initialize with stored user if available
    const storedUserStr = localStorage.getItem(this.userKey);
    const storedUser = storedUserStr ? JSON.parse(storedUserStr) : null;
    this.currentUserSubject = new BehaviorSubject<User | null>(storedUser);
    this.currentUser$ = this.currentUserSubject.asObservable();

    const storedMode = localStorage.getItem(this.modeKey) as 'trainer' | 'learner' | 'admin' | null;
    this.currentModeSubject = new BehaviorSubject<'trainer' | 'learner' | 'admin'>(
      storedMode || (storedUser ? (storedUser.role === 'trainer' ? 'trainer' : storedUser.role) : 'learner')
    );
    this.currentMode$ = this.currentModeSubject.asObservable();
  }

  /**
   * Get current user value
   */
  public get currentUserValue(): User | null {
    return this.currentUserSubject.value;
  }

  /**
   * Get current mode value
   */
  public get currentModeValue(): 'trainer' | 'learner' | 'admin' {
    return this.currentModeSubject.value;
  }

  /**
   * Set the current mode (for role switching)
   */
  public setMode(mode: 'trainer' | 'learner' | 'admin'): void {
    this.currentModeSubject.next(mode);
    localStorage.setItem(this.modeKey, mode);
  }

  /**
   * Login user with credentials
   */
  login(credentials: LoginCredentials): Observable<AuthResponse> {
    // Mock authentication - replace with actual API call
    // For demo purposes, accept any email/password
    if (!credentials.email || !credentials.password) {
      return throwError(() => new Error('Email and password are required'));
    }

    // Simulate API call with delay
    return of({
      token: 'mock-jwt-token-' + Date.now(),
      user: {
        id: '1',
        name: credentials.email.split('@')[0],
        email: credentials.email,
        role: credentials.email.includes('admin') ? 'admin' as const :
          credentials.email.includes('trainer') ? 'trainer' as const :
            'learner' as const,
        avatar: 'https://ui-avatars.com/api/?name=' + encodeURIComponent(credentials.email.split('@')[0])
      }
    }).pipe(
      delay(1000), // Simulate network delay
      tap(response => {
        // Store token and user
        if (credentials.rememberMe) {
          localStorage.setItem(this.tokenKey, response.token);
          localStorage.setItem(this.userKey, JSON.stringify(response.user));
          localStorage.setItem(this.modeKey, response.user.role);
        } else {
          sessionStorage.setItem(this.tokenKey, response.token);
          sessionStorage.setItem(this.userKey, JSON.stringify(response.user));
        }
        this.currentUserSubject.next(response.user);
        this.currentModeSubject.next(response.user.role);
      })
    );
  }

  /**
   * Register new user
   */
  register(data: RegisterData): Observable<AuthResponse> {
    // Mock registration - replace with actual API call
    if (!data.email || !data.password || !data.fullName) {
      return throwError(() => new Error('All fields are required'));
    }

    if (data.password !== data.confirmPassword) {
      return throwError(() => new Error('Passwords do not match'));
    }

    if (!data.acceptTerms) {
      return throwError(() => new Error('You must accept the terms and conditions'));
    }

    // Simulate API call
    return of({
      token: 'mock-jwt-token-' + Date.now(),
      user: {
        id: Date.now().toString(),
        name: data.fullName,
        email: data.email,
        role: data.role,
        avatar: 'https://ui-avatars.com/api/?name=' + encodeURIComponent(data.fullName)
      }
    }).pipe(
      delay(1500),
      tap(response => {
        localStorage.setItem(this.tokenKey, response.token);
        localStorage.setItem(this.userKey, JSON.stringify(response.user));
        this.currentUserSubject.next(response.user);
      })
    );
  }

  /**
   * Forgot password - send reset link
   */
  forgotPassword(request: ForgotPasswordRequest): Observable<{ message: string }> {
    // Mock forgot password - replace with actual API call
    if (!request.email) {
      return throwError(() => new Error('Email is required'));
    }

    return of({ message: 'Password reset link sent to ' + request.email }).pipe(
      delay(1000)
    );
  }

  /**
   * Logout user
   */
  logout(): void {
    // Clear storage
    localStorage.removeItem(this.tokenKey);
    localStorage.removeItem(this.userKey);
    sessionStorage.removeItem(this.tokenKey);
    sessionStorage.removeItem(this.userKey);

    // Clear user state
    this.currentUserSubject.next(null);

    // Redirect to login
    this.router.navigate(['/auth/login']);
  }

  /**
   * Check if user is authenticated
   */
  isAuthenticated(): boolean {
    const token = this.getToken();
    return !!token && !!this.currentUserValue;
  }

  /**
   * Get stored token
   */
  getToken(): string | null {
    return localStorage.getItem(this.tokenKey) || sessionStorage.getItem(this.tokenKey);
  }

  /**
   * Check if user has specific role
   */
  hasRole(role: 'learner' | 'admin' | 'trainer'): boolean {
    return this.currentUserValue?.role === role;
  }

  /**
   * Navigate to appropriate dashboard based on role/mode
   */
  navigateToDashboard(): void {
    const user = this.currentUserValue;
    if (!user) {
      this.router.navigate(['/auth/login']);
      return;
    }

    const mode = this.currentModeValue;
    switch (mode) {
      case 'admin':
        this.router.navigate(['/admin/dashboard']);
        break;
      case 'trainer':
        this.router.navigate(['/trainer/dashboard']);
        break;
      case 'learner':
      default:
        this.router.navigate(['/learner/dashboard']);
        break;
    }
  }
}

