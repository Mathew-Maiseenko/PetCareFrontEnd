import { apiClient } from '@/shared/api/client';

export type BlockedDto = {
    id: string;
    name: string;
    avatar: string | null;
    role: string;
};

export type BlockRequest = {
    blockedId: string;
};

export const fetchBlocked = async (): Promise<BlockedDto[]> => {
    const { data } = await apiClient.get<BlockedDto[]>('/blocked');
    return data;
};

export const blockUser = async (request: BlockRequest): Promise<void> => {
    await apiClient.post('/blocked', request);
};

export const unblockUser = async (blockedId: string): Promise<void> => {
    await apiClient.delete(`/blocked/${blockedId}`);
};