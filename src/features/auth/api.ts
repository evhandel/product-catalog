import type { AuthRequest, AuthResponse } from './types';
import api from '@/shared/api/axios';

export async function login(data: AuthRequest): Promise<AuthResponse> {
    const response = await api.post<AuthResponse>('/auth/login', data);
    return response.data;
}
