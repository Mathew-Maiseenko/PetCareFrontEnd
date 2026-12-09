import { apiClient } from '@/shared/api/client';

export type BannerDto = {
    id: string;
    imageUrl: string;
};

export const fetchBanners = async (): Promise<BannerDto[]> => {
    const { data } = await apiClient.get<BannerDto[]>('/banners');
    return data;
};