import { apiClient } from '@/shared/api/client';

export type ReviewItemDto = {
    id: string;
    authorName: string;
    authorAvatar: string | null;
    rating: number;
    text: string;
};

export type MasterReviewsDto = {
    averageRating: number;
    total: number;
    items: ReviewItemDto[];
};

export const fetchMasterReviews = async (masterId: string): Promise<MasterReviewsDto> => {
    const { data } = await apiClient.get<MasterReviewsDto>(`/masters/${masterId}/reviews`);
    return data;
};