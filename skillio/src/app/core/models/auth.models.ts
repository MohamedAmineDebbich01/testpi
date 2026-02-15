export interface LoginCredentials {
    email: string;
    password: string;
    rememberMe?: boolean;
}

export interface RegisterData {
    fullName: string;
    email: string;
    password: string;
    confirmPassword: string;
    role: 'learner' | 'trainer';
    acceptTerms: boolean;
}

export interface User {
    id: string;
    name: string;
    email: string;
    role: 'learner' | 'admin' | 'trainer';
    avatar?: string;
}

export interface AuthResponse {
    token: string;
    user: User;
}

export interface ForgotPasswordRequest {
    email: string;
}
