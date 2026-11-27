import { register as registerApi } from '@/shared/api/auth'
import { getApiErrorMessage } from '@/shared/api/get-api-error-message'
import { useAuthStore } from '@/shared/auth/model'
import { getRoleHomeHref } from '@/shared/navigation/role-home'
import { router } from 'expo-router'
import { useCallback, useState } from 'react'
import { useFormContext } from 'react-hook-form'
import { Alert } from 'react-native'

import { userRolesData } from '../data'
import { buildRegistrationPayload } from './registration-form/build-payload'
import { RegistrationFormValues } from './registration-form/types'
import { saveRegisteredUser } from './storage/save-registered-user'

export const useFinishRegistration = () => {
	const { getValues } = useFormContext<RegistrationFormValues>()
	const setToken = useAuthStore(state => state.setToken)
	const [isSubmitting, setIsSubmitting] = useState(false)

	const finishRegistration = useCallback(async (): Promise<boolean> => {
		const values = getValues()
		const role = userRolesData.find(
			item => item.id === values.selectedRoleId,
		)?.value

		if (!role) {
			return false
		}

		const payload = buildRegistrationPayload(values, role)

		if (!payload) {
			return false
		}

		setIsSubmitting(true)

		try {
			const auth = await registerApi(payload)
			setToken(auth.accessToken)

			saveRegisteredUser({
				...payload,
				registeredAt: new Date().toISOString(),
			})

			const href = getRoleHomeHref(role)

			if (href) {
				router.replace(href)
			}

			return true
		} catch (error) {
			Alert.alert(
				'Не удалось зарегистрироваться',
				getApiErrorMessage(error, 'Попробуйте ещё раз'),
			)
			return false
		} finally {
			setIsSubmitting(false)
		}
	}, [getValues, setToken])

	return { finishRegistration, isSubmitting }
}