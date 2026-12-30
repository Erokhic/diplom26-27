import { useEffect, useState } from 'react';

const apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:3000/api';

export function useApi(path) {
    const [data, setData] = useState(null);
    const [error, setError] = useState(false);

    useEffect(() => {
        const controller = new AbortController();

        fetch(`${apiUrl}${path}`, { signal: controller.signal })
            .then(response => {
                if (!response.ok) throw new Error('Ошибка загрузки');
                return response.json();
            })
            .then(setData)
            .catch(error => {
                if (error.name !== 'AbortError') setError(true);
            });

        return () => controller.abort();
    }, [path]);

    return { data, error };
}

export function phoneLink(phone) {
    const digits = phone.replace(/\D/g, '');
    return 'tel:' + (digits.length === 11 && digits.startsWith('8')
        ? '+7' + digits.slice(1)
        : digits.length === 11 && digits.startsWith('7')
            ? '+' + digits
            : phone.startsWith('+') ? '+' + digits : digits);
}

export function photoUrl(path) {
    if (!path) return '';
    try {
        return new URL(path, new URL(apiUrl).origin).href;
    } catch {
        return path;
    }
}