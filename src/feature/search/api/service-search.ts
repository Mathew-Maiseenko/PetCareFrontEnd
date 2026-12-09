import { apiClient } from '@/shared/api/client';

export type MasterSearchDto = {
    id: string;
    name: string;
    avatar: string | null;
    role: string;
    rating: number;
    price: number | null;
};


export const searchMasters = async (query?: string): Promise<MasterSearchDto[]> => {
    const { data } = await apiClient.get<MasterSearchDto[]>('/masters', {
        params: {
            query: query || undefined,
        },
    });
    return data;
};