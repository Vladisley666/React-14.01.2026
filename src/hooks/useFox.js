import { useState, useEffect, useCallback } from 'react';
import { fetchRandomFox } from '../api/foxes.api';

export const useFox = () => {
    const [foxUrl, setFoxUrl] = useState(null);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState(null);
    const [sortOrder, setSortOrder] = useState('asc');

    const loadFox = useCallback(async () => {
        setIsLoading(true);
        setError(null);
        try {
            const data = await fetchRandomFox();
            setFoxUrl(data.image);
        } catch (err) {
            setError(err.message);
        } finally {
            setIsLoading(false);
        }
    }, []);

    useEffect(() => {
        loadFox();
    }, [loadFox]);

    return {
        foxUrl,
        isLoading,
        error,
        sortOrder,
        setSortOrder,
        refetch: loadFox
    };
};