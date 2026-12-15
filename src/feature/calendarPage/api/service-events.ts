import { apiClient } from "@/shared/api/client";

export type EventDto = {
    id: string;
    date: string;
    allDay: boolean;
    startTime: string | null;
    endTime: string | null;
    title: string;
};

export type CreateEventDto = {
    date: string;
    allDay: boolean;
    startTime?: string;
    endTime?: string;
    title: string;
};

export const fetchEventsByDate = async (date: string): Promise<EventDto[]> => {
    const { data } = await apiClient.get<EventDto[]>('/events', {
        params: { date },
    });
    return data;
};

export const createEvent = async (body: CreateEventDto): Promise<void> => {
    await apiClient.post('/events', body);
};