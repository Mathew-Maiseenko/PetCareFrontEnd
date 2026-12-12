import { apiClient } from './client'

export type OwnerProfileResponse = {
	id: string
	name: string | null
	avatar: string | null
	phone: string
}

export type OwnerProfileUpdate = {
	name?: string
	phone?: string
	avatar?: string
}

export const fetchOwnerProfile = async (): Promise<OwnerProfileResponse> => {
	const { data } = await apiClient.get<OwnerProfileResponse>('/owner/profile')
	return data
}

export const updateOwnerProfile = async (
	body: OwnerProfileUpdate,
): Promise<{ success: boolean }> => {
	const { data } = await apiClient.put<{ success: boolean }>(
		'/owner/profile',
		body,
	)
	return data
}
