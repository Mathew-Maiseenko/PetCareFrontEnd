import { apiClient } from '@/shared/api/client';

export type MasterSearchDto = {
    id: string;
    name: string;
    avatar: string | null;
    role: string;
    rating: number;
    price: number | null;
};

export type SearchParams = {
    query?: string;
    role?: string;
    priceFrom?: number;
    priceTo?: number;
    experienceFrom?: number;
    experienceTo?: number;
    education?: boolean;
    contract?: boolean;
    date?: string;
    sort?: string;
    city?: string;
};

export const searchMasters = async (params: SearchParams): Promise<MasterSearchDto[]> => {
    const cleanParams: Record<string, any> = {};
    if (params.query) {
        cleanParams.query = params.query;
    }
    if (params.role) {
        cleanParams.role = params.role;
    }
    if (params.priceFrom) {
        cleanParams.priceFrom = params.priceFrom;
    }
    if (params.priceTo) {
        cleanParams.priceTo = params.priceTo;
    }
    if (params.experienceFrom) {
        cleanParams.experienceFrom = params.experienceFrom;
    }
    if (params.experienceTo) {
        cleanParams.experienceTo = params.experienceTo;
    }
    if (params.education) {
        cleanParams.education = params.education;
    }
    if (params.date) {
        cleanParams.date = params.date;
    }
    if (params.contract) {
        cleanParams.contract = params.contract;
    }
    if (params.sort) {
        cleanParams.sort = params.sort;
    }
    if (params.city) {
        cleanParams.city = params.city;
    }
    const { data } = await apiClient.get<MasterSearchDto[]>('/masters', {
        params: cleanParams,
    });
    return data;
};