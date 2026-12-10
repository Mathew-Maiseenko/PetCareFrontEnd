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
