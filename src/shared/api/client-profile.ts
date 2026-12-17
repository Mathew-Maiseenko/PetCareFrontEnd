import { apiClient } from './client'

export type ClientProfileResponse = {
	id: string
	name: string | null
	avatar: string | null
	phone: string
	isBlocked: boolean
}

export type ClientPetResponse = {
	id: string
	name: string | null
	avatar: string | null
	breed: string
	type: string
	gender: string | null
	age: number
	description: string | null
	sterilized: boolean
	emergencyActions: string[]
}

export const fetchClientProfile = async (
	clientId: string,
): Promise<ClientProfileResponse> => {
	const { data } = await apiClient.get<ClientProfileResponse>(
		`/clients/${clientId}`,
	)
	return data
}

export const fetchClientPet = async (
	clientId: string,
): Promise<ClientPetResponse[]> => {
	const { data } = await apiClient.get<ClientPetResponse[]>(
		`/clients/${clientId}/pet`,
	)
	return data
}
