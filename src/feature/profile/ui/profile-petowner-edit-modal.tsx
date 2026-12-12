import { useUserProfileStore } from '@/entity/user/model'
import {
	ProviderRole,
	UserOwnerProfile,
	UserProfile,
	UserRole,
} from '@/entity/user/types'
import { applyStepErrors } from '@/feature/registr/lib/registration-form/apply-step-errors'
import { StyledButton } from '@/shared/ui/Button'
import CloseIcon from '@/shared/ui/Icons/Close'
import TickIcon from '@/shared/ui/Icons/Tick'
import { Colors } from '@/shared/styles'
import { Href, router } from 'expo-router'
import { useEffect } from 'react'
import { Controller, useForm } from 'react-hook-form'
import {
	KeyboardAvoidingView,
	Modal,
	Platform,
	Pressable,
	ScrollView,
	View,
	Alert,
} from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import { updateOwnerProfile } from '@/shared/api/ownerProfile'

import { buildDisplayName, profileToFormValues } from '../lib/profile-to-form'
import {
	ProfileEditFormValues,
	validateProfileEditForm,
} from '../lib/validation/profile-edit'
import { ProfileEditAvatar } from './profile-edit-avatar'
import { ProfileEditField } from './profile-edit-field'
import { profileEditStyles } from './profile-edit-styles'

type ProfileEditModalProps = {
	visible: boolean
	role: ProviderRole
	profile: UserProfile | UserOwnerProfile
	onClose: () => void
}

export function ProfilePetownerEditModal({
	visible,
	role,
	profile,
	onClose,
}: ProfileEditModalProps) {
	const updateProviderProfile = useUserProfileStore(
		state => state.updateProviderProfile,
	)
	const fetchOwnerProfile = useUserProfileStore(
		state => state.fetchOwnerProfile,
	)

	const {
		control,
		handleSubmit,
		reset,
		setError,
		clearErrors,
		watch,
		setValue,
	} = useForm<ProfileEditFormValues>({
		defaultValues: profileToFormValues(profile),
		mode: 'onSubmit',
	})

	const avatarUri = watch('avatarUri')

	useEffect(() => {
		if (visible) {
			reset(profileToFormValues(profile))
		}
	}, [visible, profile, reset])

	const handleSave = async (values: ProfileEditFormValues) => {
		const validation = validateProfileEditForm(values)

		if (!validation.isValid) {
			applyStepErrors(setError, validation.errors)
			return
		}

		clearErrors()

		try {
			await updateOwnerProfile({
				name: values.firstName.trim(),
				phone: values.phone.trim(),
				avatar: values.avatarUri || undefined,
			})
			updateProviderProfile(role, {
				firstName: values.firstName.trim(),
				birthDate: values.birthDate.trim(),
				phone: values.phone.trim(),
				avatarUri: values.avatarUri,
				name: buildDisplayName(values.firstName),
			})
			await fetchOwnerProfile()

			onClose()
		} catch (error) {
			console.error('Ошибка сохранения профиля:', error)
			Alert.alert('Ошибка', 'Не удалось сохранить изменения. Попробуйте позже.')
		}

		onClose()
	}

	return (
		<Modal
			visible={visible}
			animationType='slide'
			presentationStyle='fullScreen'
			onRequestClose={onClose}
		>
			<SafeAreaView style={profileEditStyles.screen} edges={['top', 'bottom']}>
				<KeyboardAvoidingView
					style={profileEditStyles.screen}
					behavior={Platform.OS === 'ios' ? 'padding' : undefined}
				>
					<View style={profileEditStyles.header}>
						<Pressable
							onPress={onClose}
							hitSlop={8}
							style={({ pressed }) => [
								profileEditStyles.headerButtonLeft,
								pressed && { opacity: 0.6 },
							]}
						>
							<CloseIcon width={24} height={24} />
						</Pressable>
						<Pressable
							onPress={handleSubmit(handleSave)}
							hitSlop={8}
							style={({ pressed }) => [
								profileEditStyles.headerButtonRight,
								pressed && { opacity: 0.6 },
							]}
						>
							<TickIcon
								width={28}
								height={28}
								color={Colors.iconAccent}
								strokeWidth={2}
							/>
						</Pressable>
					</View>

					<ScrollView
						keyboardShouldPersistTaps='handled'
						contentContainerStyle={profileEditStyles.scrollContent}
					>
						<View style={profileEditStyles.avatarBlock}>
							<Controller
								control={control}
								name='avatarUri'
								render={() => (
									<ProfileEditAvatar
										avatarUri={avatarUri}
										onAvatarChange={uri => setValue('avatarUri', uri)}
									/>
								)}
							/>
						</View>

						<View style={profileEditStyles.form}>
							<ProfileEditField
								control={control}
								name='firstName'
								label='Имя'
								autoCapitalize='words'
								onClearError={() => clearErrors('firstName')}
							/>
							<ProfileEditField
								control={control}
								name='birthDate'
								label='Дата рождения'
								placeholder='01.01.2025'
							/>
							<ProfileEditField
								control={control}
								name='phone'
								label='Номер телефона'
								placeholder='+375 (44) 99 999 99'
								keyboardType='phone-pad'
								onClearError={() => clearErrors('phone')}
							/>
						</View>
					</ScrollView>
				</KeyboardAvoidingView>
			</SafeAreaView>
		</Modal>
	)
}
