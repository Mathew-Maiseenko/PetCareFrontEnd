import { apiClient } from './client'

export type OwnerProfileResponse = {
	id: string
	name: string | null
	avatar: string | null
	phone: string
}

export const fetchOwnerProfile = async (): Promise<OwnerProfileResponse> => {
	const { data } = await apiClient.get<OwnerProfileResponse>('/owner/profile')
	return data
}
