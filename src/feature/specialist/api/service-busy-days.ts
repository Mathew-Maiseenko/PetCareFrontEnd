import { apiClient } from "@/shared/api/client";

export type BusyDayDto = {
    date: string;
};

export const fetchBusyDays = async (masterId: string, from: string, to: string): Promise<BusyDayDto[]> => {
    const { data } = await apiClient.get<BusyDayDto[]>(`/masters/${masterId}/busy-days`, {
        params: { from, to },
    });
    return data;
};