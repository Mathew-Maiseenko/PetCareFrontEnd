import { apiClient } from "@/shared/api/client";

export type BusyDayDto = {
    date: string
}

export const fetchBusyDays = async (from: string, to: string): Promise<BusyDayDto[]> => {
    const { data } = await apiClient.get<BusyDayDto[]>('/events/busy-days', {
        params: { from, to },
    });
    return data;
}