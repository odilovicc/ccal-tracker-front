export interface AuthRegisterFields {
    email: string;
    password: string;
    password_confirmation: string;
    name: string;
}

export interface AuthLoginFields {
    email: string;
    password: string;
}

export interface AuthUser {
    id: number;
    name: string;
    email: string;
    created_at: string;
    updated_at: string;
}

export interface AuthResponse {
    token: string;
}