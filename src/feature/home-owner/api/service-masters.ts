import { apiClient } from '@/shared/api/client';

export type MasterDto = {
    id: string;
    name: string;
    avatar: string | null;
    role: string;
    rating: number;
};

export const fetchRecommendedMasters = async (): Promise<MasterDto[]> => {
    const { data } = await apiClient.get<MasterDto[]>('/masters/recommended');
    return data;
};