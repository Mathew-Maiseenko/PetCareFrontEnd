import { apiClient } from "@/shared/api/client";

export type OrderDto = {
    id: string;
    clientId: string;
    clientName: string;
    clientAvatar: string;
    date: string;
    allDay: boolean;
    startTime?: string;
    endTime?: string;
    status: string;
}

export const fetchOrders = async (): Promise<OrderDto[]> => {
    const { data } = await apiClient.get<OrderDto[]>('/orders');
    return data;
}