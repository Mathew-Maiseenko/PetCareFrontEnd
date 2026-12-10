import { apiClient } from './client'

export type PetApiResponse = {
	id: string
	name: string | null
	avatar: string | null
	breed: string
	gender: string | null
	age: number
	description: string | null
	sterilized: boolean
	characteristics: string[]
}

export const fetchMyPets = async (): Promise<PetApiResponse[]> => {
	const { data } = await apiClient.get<PetApiResponse[]>('/pets')
	return data
}
