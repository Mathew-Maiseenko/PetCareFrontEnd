import { ProviderRole, PetProfile, UserRole } from '@/entity/user/types'
import { useState, useEffect } from 'react'
import { ScrollView, View, ActivityIndicator, Alert } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import { useRouter, useLocalSearchParams } from 'expo-router'

import { PROVIDER_ROLE_LABEL } from '../lib/role-label'
import { ViewProfilePetHeader } from './view-profile-pet-header'
import { ProfileIdentity } from './profile-identity'
import { ProfileBreedPet } from './profile-breed-pet'
import { ProfileTypePet } from './profile-type-pet'
import { ProfileDescriptionCard } from './profile-description-card'
import { ProfilePetDetailsSheet } from './profile-pet-details-sheet'
import { styles } from './styles'
import { StyledButton } from '@/shared/ui/Button'
import { fetchClientPet, ClientPetResponse } from '@/shared/api/client-profile'

type ProfileScreenProps = {
	role: ProviderRole
	onPressEdit?: () => void
	onPressDetails?: () => void
}

export function ViewProfilePetScreen({
	role,
	onPressDetails,
}: ProfileScreenProps) {
	const router = useRouter()
	const { clientId } = useLocalSearchParams<{ clientId: string }>()
	const [pet, setPet] = useState<ClientPetResponse | null>(null)
	const [isLoading, setIsLoading] = useState(true)
	const [isDetailsOpen, setIsDetailsOpen] = useState(false)

	useEffect(() => {
		const loadPet = async () => {
			if (!clientId) {
				Alert.alert('Ошибка', 'ID клиента не передан')
				router.back()
				return
			}

			try {
				const data = await fetchClientPet(clientId)
				setPet(data)
			} catch (error) {
				console.error('Ошибка загрузки питомца:', error)
				Alert.alert('Ошибка', 'Не удалось загрузить питомца')
				router.back()
			} finally {
				setIsLoading(false)
			}
		}

		loadPet()
	}, [clientId])

	if (isLoading) {
		return (
			<SafeAreaView style={styles.screen} edges={['top']}>
				<View
					style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}
				>
					<ActivityIndicator size='large' />
				</View>
			</SafeAreaView>
		)
	}

	if (!pet) return null

	const handlePressDetails = () => {
		onPressDetails?.()
		setIsDetailsOpen(true)
	}

	const petProfile = {
		id: pet.id,
		name: pet.name || 'Без имени',
		type: pet.type || 'Не указан',
		breed: pet.breed,
		age: pet.age ? `${pet.age} лет` : '',
		avatarUri: pet.avatar,
		description: pet.description || 'Описание отсутствует',
		fullDescription: pet.description || 'Описание отсутствует',
		action: pet.emergencyActions?.join(', ') || 'Не указано',
		vaccination: false,
	}

	return (
		<SafeAreaView style={styles.screen} edges={['top']}>
			<ScrollView>
				<View style={[styles.topBlock, { paddingBottom: 0 }]}>
					<ViewProfilePetHeader onPressBack={() => router.back()} />
					<ProfileIdentity
						name={petProfile.name}
						roleLabel={PROVIDER_ROLE_LABEL[UserRole.PET]}
						avatarUri={petProfile.avatarUri}
					/>
					<ProfileTypePet type={petProfile.type} />
					<ProfileBreedPet breed={petProfile.breed} />
				</View>
				<ProfileDescriptionCard
					description={petProfile.description}
					onPressDetails={handlePressDetails}
				/>
				<StyledButton
					onPress={() => router.back()}
					style={{ width: '90%', marginLeft: '5%', marginTop: 15 }}
				>
					Личный кабинет хозяина
				</StyledButton>
			</ScrollView>
			<ProfilePetDetailsSheet
				visible={isDetailsOpen}
				onClose={() => setIsDetailsOpen(false)}
				profile={petProfile}
			/>
		</SafeAreaView>
	)
}
