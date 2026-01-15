import { Injectable, signal, computed } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { Observable, tap } from 'rxjs';

import { environment } from '@environments/environment';
import { User, AuthResponse } from '../models';

@Injectable({
    providedIn: 'root',
})
export class AuthService {
    private readonly apiUrl = `${environment.apiUrl}/auth`;

    private currentUser = signal<User | null>(null);
    private token = signal<string | null>(null);

    isLoggedIn = computed(() => !!this.token());
    user = computed(() => this.currentUser());

    constructor(
        private http: HttpClient,
        private router: Router,
    ) {
        this.loadStoredAuth();
    }

    private loadStoredAuth(): void {
        const storedToken = localStorage.getItem('token');
        const storedUser = localStorage.getItem('user');

        if (storedToken && storedUser) {
            this.token.set(storedToken);
            this.currentUser.set(JSON.parse(storedUser));
        }
    }

    register(data: { email: string; password: string; fullName: string; phone?: string }): Observable<AuthResponse> {
        return this.http.post<AuthResponse>(`${this.apiUrl}/customer/register`, data).pipe(
            tap((response) => this.handleAuthResponse(response))
        );
    }

    login(email: string, password: string): Observable<AuthResponse> {
        return this.http.post<AuthResponse>(`${this.apiUrl}/customer/login`, { email, password }).pipe(
            tap((response) => this.handleAuthResponse(response))
        );
    }

    logout(): void {
        this.token.set(null);
        this.currentUser.set(null);
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        this.router.navigate(['/']);
    }

    getToken(): string | null {
        return this.token();
    }

    private handleAuthResponse(response: AuthResponse): void {
        if (response.accessToken && response.user) {
            this.token.set(response.accessToken);
            this.currentUser.set(response.user);
            localStorage.setItem('token', response.accessToken);
            localStorage.setItem('user', JSON.stringify(response.user));
        }
    }
}
