import { apiClient } from '@/shared/api/client';

export type MasterDetailsDto = {
    id: string;
    name: string;
    avatar: string | null;
    role: string;
    description: string | null;
    rating: number;
    reviewsCount: number;
    price: number | null;
    city: string | null;
    phone: string;
    services: string[] | null;
};

export const fetchMasterDetails = async (id: string): Promise<MasterDetailsDto> => {
    const { data } = await apiClient.get<MasterDetailsDto>(`/masters/${id}`);
    return data;
};