import { apiClient } from '@/shared/api/client';


export type FavoriteDto = {
    id: string;
    name: string;
    avatar: string | null;
    role: string;
};

export type AddFavoriteRequest = {
    masterId: string;
};

export const addToFavorites = async (request: AddFavoriteRequest): Promise<void> => {
    await apiClient.post('/favorites', request);
};

export const removeFromFavorites = async (masterId: string): Promise<void> => {
    await apiClient.delete(`/favorites/${masterId}`);
};

export const fetchFavorites = async (): Promise<FavoriteDto[]> => {
    const { data } = await apiClient.get<FavoriteDto[]>('/favorites');
    return data;
};