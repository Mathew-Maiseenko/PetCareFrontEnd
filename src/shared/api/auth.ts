import { RegistrationPayload } from '@/feature/registr/types/stored-user'

import { apiClient } from './client'
import { AuthResponseDto } from './types'

export type LoginPayload = {
	phone: string
	password: string
}

export const register = async (
	body: RegistrationPayload,
): Promise<AuthResponseDto> => {
	const { data } = await apiClient.post<AuthResponseDto>('/auth/register', body)
	return data
}

export const login = async (body: LoginPayload): Promise<AuthResponseDto> => {
	const { data } = await apiClient.post<AuthResponseDto>('/auth/login', body)
	return data
}