import { apiClient } from './client'

export type ClientProfileResponse = {
	id: string
	name: string | null
	avatar: string | null
	phone: string
	isBlocked: boolean
}

export const fetchClientProfile = async (
	clientId: string,
): Promise<ClientProfileResponse> => {
	const { data } = await apiClient.get<ClientProfileResponse>(
		`/clients/${clientId}`,
	)
	return data
}
