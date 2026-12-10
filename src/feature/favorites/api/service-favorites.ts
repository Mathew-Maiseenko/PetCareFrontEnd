import { apiClient } from '@/shared/api/client';

export const addToFavorites = async (masterId: string): Promise<void> => {
    await apiClient.post('/favorites', { masterId });
};

export const removeFromFavorites = async (masterId: string): Promise<void> => {
    await apiClient.delete(`/favorites/${masterId}`);
};

export const fetchFavorites = async (): Promise<{ id: string }[]> => {
    const { data } = await apiClient.get('/favorites');
    return data;
};