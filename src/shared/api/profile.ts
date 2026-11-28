import { isLocalMediaUri } from './resolve-media-url'
import { apiClient } from './client'
import {
	ProfileBasicUpdateDto,
	ProfileDetailsUpdateDto,
	ProfileResponseDto,
} from './types'

const multipartConfig = {
	headers: { Accept: 'application/json' },
	transformRequest: (data: unknown, headers: Record<string, unknown>) => {
		if (typeof FormData !== 'undefined' && data instanceof FormData) {
			delete headers['Content-Type']
		}
		return data
	},
}

export const fetchProfile = async (): Promise<ProfileResponseDto> => {
	const { data } = await apiClient.get<ProfileResponseDto>('/profile')
	return data
}

export const updateProfileBasic = async (
	body: ProfileBasicUpdateDto,
	avatarLocalUri?: string | null,
): Promise<ProfileResponseDto> => {
	const formData = new FormData()

	formData.append('data', {
		string: JSON.stringify(body),
		type: 'application/json',
		name: 'data.json',
	} as unknown as Blob)

	if (avatarLocalUri && isLocalMediaUri(avatarLocalUri)) {
		formData.append('avatar', {
			uri: avatarLocalUri,
			name: 'avatar.jpg',
			type: 'image/jpeg',
		} as unknown as Blob)
	}

	const { data } = await apiClient.put<ProfileResponseDto>(
		'/profile/basic',
		formData,
		multipartConfig,
	)
	return data
}

export const updateProfileDetails = async (
	body: ProfileDetailsUpdateDto,
): Promise<ProfileResponseDto> => {
	const { data } = await apiClient.put<ProfileResponseDto>(
		'/profile/details',
		body,
	)
	return data
}