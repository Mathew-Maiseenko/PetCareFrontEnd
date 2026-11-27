import { apiClient } from './client'
import { ProfileResponseDto } from './types'

export const fetchProfile = async (): Promise<ProfileResponseDto> => {
	const { data } = await apiClient.get<ProfileResponseDto>('/profile')
	return data
}