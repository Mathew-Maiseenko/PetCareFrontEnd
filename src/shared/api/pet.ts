import { apiClient } from './client'

export type PetApiResponse = {
	id: string
	name: string | null
	avatar: string | null
	breed: string
	gender: string | null
	age: number
	type: string | null
	description: string | null
	sterilized: boolean
	characteristics: string[]
}

export type PetUpdateBody = {
	name: string
	petType: string
	breed: string
	gender: string | null
	age: number
	description: string
	avatar?: string | null
	isSterilized: boolean
	characteristics?: string[]
}

export type PetCreateBody = {
	name: string
	petType: string
	breed: string
	age: number
	description?: string
	isSterilized?: boolean
	avatar?: string | null
	characteristics?: string[]
}

export const fetchMyPets = async (): Promise<PetApiResponse[]> => {
	const { data } = await apiClient.get<PetApiResponse[]>('/pets')
	return data
}

export const updatePet = async (petId: string, body: PetUpdateBody) => {
	const { data } = await apiClient.put<{ success: boolean }>(
		`/pets/${petId}`,
		body,
	)
	return data
}

export const createPet = async (body: PetCreateBody) => {
	const { data } = await apiClient.post<{ id: string; success: boolean }>(
		'/pets',
		body,
	)
	return data
}
