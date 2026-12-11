import { mapAuthUserToStored } from '@/feature/log-in/lib/map-auth-to-stored'
import { LoginFormValues } from '@/feature/log-in/lib/login-form/types'
import { applyStepErrors } from '@/feature/registr/lib/registration-form/apply-step-errors'
import { saveRegisteredUser } from '@/feature/registr/lib/storage/save-registered-user'
import { loadLoginDraft, saveLoginDraft } from '@/feature/log-in/lib/storage/login-draft'
import { validateLoginForm } from '@/feature/log-in/lib/validation/login'
import { login as loginApi } from '@/shared/api/auth'
import { getApiErrorMessage } from '@/shared/api/get-api-error-message'
import { useAuthStore } from '@/shared/auth/model'
import { getRoleHomeHref } from '@/shared/navigation/role-home'
import { StyledButton } from '@/shared/ui/Button'
import { StyledInput } from '@/shared/ui/Input'
import Logo from '@/shared/ui/Logo'
import { StepBackButton } from '@/shared/ui/StepBackButton'
import { router } from 'expo-router'
import { useEffect, useState } from 'react'
import { Controller, useForm } from 'react-hook-form'
import { Alert, StyleSheet, Text, View } from 'react-native'

export default function LogInScreen() {
	const setToken = useAuthStore(state => state.setToken)
	const [isSubmitting, setIsSubmitting] = useState(false)

	const { control, handleSubmit, setError, clearErrors, watch } =
		useForm<LoginFormValues>({
			defaultValues: loadLoginDraft(),
			mode: 'onSubmit',
		})

	useEffect(() => {
		const subscription = watch(values => {
			saveLoginDraft({
				username: values.username ?? '',
				password: values.password ?? '',
			})
		})

		return () => subscription.unsubscribe()
	}, [watch])

	const onSubmit = async (values: LoginFormValues) => {
		const validation = validateLoginForm(values)

		if (!validation.isValid) {
			applyStepErrors(setError, validation.errors)
			return
		}

		clearErrors()
		setIsSubmitting(true)

		try {
			const auth = await loginApi({
				phone: values.username.trim(),
				password: values.password,
			})

			setToken(auth.accessToken)
			saveRegisteredUser(mapAuthUserToStored(auth.user, values.password))
			saveLoginDraft(values)

			const href = getRoleHomeHref(auth.user.role)

			if (href) {
				router.replace(href)
			}
		} catch (error) {
			Alert.alert('Ошибка', getApiErrorMessage(error, 'Не удалось войти'))
		} finally {
			setIsSubmitting(false)
		}
	}

	return (
		<View style={styles.container}>
			<View style={styles.header}>
				<StepBackButton onPress={() => router.replace('/')} />
			</View>
			<View style={styles.form}>
				<Logo />

				<Controller
					control={control}
					name='username'
					render={({ field: { value, onChange }, fieldState }) => (
						<View style={styles.field}>
							<StyledInput
								placeholder='+375 (44) 99 999 99'
								value={value}
								onChangeText={text => {
									onChange(text)
									clearErrors('username')
								}}
								autoCapitalize='none'
								keyboardType='phone-pad'
							/>
							{fieldState.error?.message ? (
								<Text style={styles.error}>{fieldState.error.message}</Text>
							) : null}
						</View>
					)}
				/>
				<Controller
					control={control}
					name='password'
					render={({ field: { value, onChange }, fieldState }) => (
						<View style={styles.field}>
							<StyledInput
								placeholder='Пароль'
								password
								value={value}
								onChangeText={text => {
									onChange(text)
									clearErrors('password')
								}}
								secureTextEntry
							/>
							{fieldState.error?.message ? (
								<Text style={styles.error}>{fieldState.error.message}</Text>
							) : null}
						</View>
					)}
				/>
			</View>
			<StyledButton
				full
				onPress={handleSubmit(onSubmit)}
				disabled={isSubmitting}
			>
				{isSubmitting ? 'Вход' : 'Войти'}
			</StyledButton>
		</View>
	)
}

const styles = StyleSheet.create({
	form: {
		width: '100%',
		justifyContent: 'flex-start',
		alignItems: 'center',
		flexDirection: 'column',
		gap: 24,
		flex: 1,
	},

	container: {
		width: '100%',
		flex: 1,
		justifyContent: 'space-between',
		alignItems: 'center',
		flexDirection: 'column',
	},
	header: {
		width: '100%',
		minHeight: 32,
		alignItems: 'flex-start',
		justifyContent: 'center',
	},
	field: {
		width: '100%',
		gap: 4,
	},
	error: {
		color: 'red',
		fontSize: 12,
	},
})