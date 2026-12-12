import { apiClient } from "@/shared/api/client";

export type BookingRequestDto = {
    masterId: string;
    date: string;
    allDay: boolean;
    startTime?: string;
    endTime?: string;
}

export type BookingResponseDto = {
    id: string;
    status: string;
}

export const createBooking = async (data: BookingRequestDto): Promise<BookingResponseDto> => {
    const response = await apiClient.post<BookingResponseDto>('/bookings', data);
    return response.data;
}