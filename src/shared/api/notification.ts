import { apiClient } from './client'

export type SitterNotificationApiResponse = {
	id: string
	clientId: string
	name: string
	avatar: string | null
	date: string
	startTime: string
	endTime: string
	status: 'new' | 'older'
	bookingStatus: 'PENDING' | 'ACCEPTED' | 'REJECTED' | 'CANCELLED' | 'COMPLETED'
}

export type PageResponse<T> = {
	content: T[]
}

export const fetchNotifications = async (
	status: 'new' | 'older',
): Promise<SitterNotificationApiResponse[]> => {
	const { data } = await apiClient.get<SitterNotificationApiResponse[]>(
		`/notifications?status=${status}`,
	)
	return data
}

export const acceptBooking = async (id: string) => {
	const { data } = await apiClient.post<{ success: boolean; status: string }>(
		`/notifications/${id}/accept`,
	)
	return data
}

export const rejectBooking = async (id: string) => {
	const { data } = await apiClient.post<{ success: boolean; status: string }>(
		`/notifications/${id}/reject`,
	)
	return data
}
