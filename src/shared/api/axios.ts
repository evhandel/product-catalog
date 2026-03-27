import axios from 'axios';

export const TOKEN_KEY = 'access_token';

let onUnauthorized: (() => void) | null = null;

export function setUnauthorizedHandler(handler: () => void) {
    onUnauthorized = handler;
}

const api = axios.create({
    baseURL: import.meta.env['VITE_API_BASE_URL'],
});

api.interceptors.request.use((config) => {
    const token = localStorage.getItem(TOKEN_KEY) ?? sessionStorage.getItem(TOKEN_KEY);
    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
});

api.interceptors.response.use(
    (response) => response,
    (error: unknown) => {
        if (axios.isAxiosError(error) && error.response?.status === 401) {
            onUnauthorized?.();
        }
        return Promise.reject(error);
    },
);

export default api;
