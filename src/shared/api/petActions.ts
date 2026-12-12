import { apiClient } from './client'

export type PetActionApiResponse = {
	id: string
	title: string
}

export const fetchPetActions = async (): Promise<PetActionApiResponse[]> => {
	const { data } = await apiClient.get<PetActionApiResponse[]>('/pets/actions')
	return data
}
