import api from './api';
import { ApiResponse, AuthTokens } from '../types';

export const authService = {
    async register(data: {
        email: string;
        password: string;
        firstName: string;
        lastName: string;
        phone?: string;
    }): Promise<AuthTokens> {
        const response = await api.post<ApiResponse<AuthTokens>>('/api/auth/register', data);
        return response.data.data;
    },

    async login(data: { email: string; password: string }): Promise<AuthTokens> {
        const response = await api.post<ApiResponse<AuthTokens>>('/api/auth/login', data);
        return response.data.data;
    },
};
