import { create } from 'zustand';
import { login as loginApi } from './api';
import { TOKEN_KEY } from '@/shared/api/axios';
import { getErrorMessage } from '@/shared/lib/getErrorMessage';
import type { AuthRequest, User } from './types';

interface AuthState {
    user: User | null;
    token: string | null;
    isAuthenticated: boolean;
    rememberMe: boolean;
    loading: boolean;
    error: string | null;
}

interface AuthActions {
    login: (data: AuthRequest) => Promise<void>;
    logout: () => void;
    initAuth: () => void;
    setRememberMe: (value: boolean) => void;
}

export const useAuthStore = create<AuthState & AuthActions>()((set, get) => ({
    user: null,
    token: null,
    isAuthenticated: false,
    rememberMe: false,
    loading: false,
    error: null,

    login: async (data) => {
        set({ loading: true, error: null });
        try {
            const response = await loginApi(data);
            const { accessToken } = response;
            const user: User = {
                id: response.id,
                username: response.username,
                email: response.email,
                firstName: response.firstName,
                lastName: response.lastName,
                gender: response.gender,
                image: response.image,
            };
            const storage = get().rememberMe ? localStorage : sessionStorage;
            storage.setItem(TOKEN_KEY, accessToken);
            set({ user, token: accessToken, isAuthenticated: true, loading: false });
        } catch (error: unknown) {
            const message = getErrorMessage(error, 'Ошибка авторизации');
            set({ error: message, loading: false });
        }
    },

    logout: () => {
        localStorage.removeItem(TOKEN_KEY);
        sessionStorage.removeItem(TOKEN_KEY);
        set({ user: null, token: null, isAuthenticated: false });
    },

    initAuth: () => {
        const token = localStorage.getItem(TOKEN_KEY) ?? sessionStorage.getItem(TOKEN_KEY);
        if (token) {
            set({ token, isAuthenticated: true });
        }
    },

    setRememberMe: (value) => {
        set({ rememberMe: value });
    },
}));
