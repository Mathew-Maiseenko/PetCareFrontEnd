import { useUserProfileStore } from '@/entity/user/model'
import { UserRole } from '@/entity/user/types'
import { fetchProfile } from '@/shared/api/profile'
import { useAuthStore } from '@/shared/auth/model'
import { useCallback, useEffect } from 'react'
import { Alert } from 'react-native'

import { getApiErrorMessage } from '@/shared/api/get-api-error-message'

import { mapProfileResponseToUserProfile } from './map-profile-response'

const API_PROFILE_ROLES = [UserRole.PET_NURSE, UserRole.PET_HOTEL] as const

export const useLoadProviderProfile = (role: UserRole) => {
	const setProviderProfile = useUserProfileStore(
		state => state.setProviderProfile,
	)
	const accessToken = useAuthStore(state => state.accessToken)
	const hydrated = useAuthStore(state => state.hydrated)
	const hydrate = useAuthStore(state => state.hydrate)

	const load = useCallback(async () => {
		const dto = await fetchProfile()

		if (dto.role !== role) {
			return
		}

		setProviderProfile(role, mapProfileResponseToUserProfile(dto))
	}, [role, setProviderProfile])

	useEffect(() => {
		if (!API_PROFILE_ROLES.includes(role as (typeof API_PROFILE_ROLES)[number])) {
			return
		}

		if (!hydrated) {
			hydrate()
			return
		}

		if (!accessToken) {
			return
		}

		let cancelled = false

		load().catch(error => {
			if (cancelled) {
				return
			}
			Alert.alert(
				'Ошибка',
				getApiErrorMessage(error, 'Не удалось загрузить профиль'),
			)
		})

		return () => {
			cancelled = true
		}
	}, [role, accessToken, hydrated, hydrate, load])
}