import { useUserProfileStore } from '@/entity/user/model'
import { ProviderRole, PetProfile } from '@/entity/user/types'
import { applyStepErrors } from '@/feature/registr/lib/registration-form/apply-step-errors'
import { StyledButton } from '@/shared/ui/Button'
import CloseIcon from '@/shared/ui/Icons/Close'
import TickIcon from '@/shared/ui/Icons/Tick'
import { Colors } from '@/shared/styles'
import { useEffect } from 'react'
import { Controller, useForm } from 'react-hook-form'
import { useRouter } from 'expo-router'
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
import { updatePet, createPet } from '@/shared/api/pet'
import { profilePetToFormValues } from '../lib/profile-pet-to-form'
import {
	ProfilePetEditFormValues,
	validateProfilePetEditForm,
} from '../lib/validation/profile-pet-edit'
import { ProfileEditAvatar } from './profile-edit-avatar'
import { ProfileEditField } from './profile-edit-field'
import { profileEditStyles } from './profile-edit-styles'

type ProfileEditModalProps = {
	visible: boolean
	role: ProviderRole
	profile: PetProfile
	onClose: () => void
}
export function ProfilePetEditModal({
	visible,
	role,
	profile,
	onClose,
}: ProfileEditModalProps) {
	const fetchPetsList = useUserProfileStore(state => state.fetchPetsList)

	const {
		control,
		handleSubmit,
		reset,
		setError,
		clearErrors,
		watch,
		setValue,
	} = useForm<ProfilePetEditFormValues>({
		defaultValues: profilePetToFormValues(profile),
		mode: 'onSubmit',
	})
	const router = useRouter()

	const avatarUri = watch('avatarUri')

	useEffect(() => {
		if (visible) {
			reset(profilePetToFormValues(profile))
		}
	}, [visible, profile, reset])

	const saveData = async (values: ProfilePetEditFormValues) => {
		const validation = validateProfilePetEditForm(values)
		if (!validation.isValid) {
			applyStepErrors(setError, validation.errors)
			return
		}

		clearErrors()

		try {
			if (profile.id) {
				await updatePet(profile.id, {
					name: values.name.trim(),
					petType: values.type.trim(),
					breed: values.breed.trim(),
					age: parseInt(values.age) || 0,
					description: profile.description || '',
					isSterilized: profile.vaccination || false,
					avatar: values.avatarUri || undefined,
					gender: 'MALE',
				})
			} else {
				await createPet({
					name: values.name.trim(),
					petType: values.type.trim(),
					breed: values.breed.trim(),
					age: parseInt(values.age) || 0,
					description: '',
					avatar: values.avatarUri || undefined,
					isSterilized: false,
				})
			}
			await fetchPetsList()
			return true
		} catch (error) {
			console.error('Ошибка сохранения питомца:', error)
			Alert.alert('Ошибка', 'Не удалось сохранить изменения. Попробуйте позже.')
			return false
		}
	}

	const handleSave = async (values: ProfilePetEditFormValues) => {
		const isSaved = await saveData(values)
		if (isSaved) {
			onClose()
		}
	}

	const handleAddInfo = async (values: ProfilePetEditFormValues) => {
		const isSaved = await saveData(values)
		if (isSaved) {
			onClose()
			router.push(
				`/pet-owner/profile/petprofile/information?petId=${profile.id}` as any,
			)
		}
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
								profileEditStyles.headerButton,
								pressed && { opacity: 0.6 },
							]}
						>
							<CloseIcon width={22} height={22} />
						</Pressable>
						<Pressable
							onPress={handleSubmit(handleSave)}
							hitSlop={8}
							style={({ pressed }) => [
								profileEditStyles.headerButton,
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
								name='name'
								label='Кличка'
								autoCapitalize='words'
								onClearError={() => clearErrors('name')}
							/>
							<ProfileEditField
								control={control}
								name='type'
								label='Какой питомец?'
								placeholder='Какой у Вас питомец?'
							/>
							<ProfileEditField
								control={control}
								name='breed'
								label='Порода питомца'
								onClearError={() => clearErrors('breed')}
							/>
							<ProfileEditField
								control={control}
								name='age'
								label='Возраст питомца'
								onClearError={() => clearErrors('age')}
							/>
						</View>
					</ScrollView>

					<View style={profileEditStyles.footer}>
						<StyledButton onPress={handleSubmit(handleAddInfo)}>
							Дополнить информацию
						</StyledButton>
					</View>
				</KeyboardAvoidingView>
			</SafeAreaView>
		</Modal>
	)
}
