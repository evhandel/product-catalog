import axios from 'axios';

export function getErrorMessage(error: unknown, fallback = 'Произошла ошибка'): string {
    if (axios.isAxiosError(error)) {
        return error.response?.data?.message ?? error.message;
    }
    if (error instanceof Error) {
        return error.message;
    }
    return fallback;
}
