import { useUserProfileStore } from '@/entity/user/model'
import { ProviderRole, PetProfile, UserRole } from '@/entity/user/types'
import { useState } from 'react'
import { ActivityIndicator, ScrollView, View } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import { useRouter } from 'expo-router'

import { PROVIDER_ROLE_LABEL } from '../lib/role-label'
import { ProfileHeader } from './profile-header'
import { ProfileIdentity } from './profile-identity'
import { ProfileSwitch } from './profile-switch'
import { ProfileBreedPet } from './profile-breed-pet'
import { ProfileTypePet } from './profile-type-pet'
import { ProfileDescriptionCard } from './profile-description-card'
import { ProfilePetDetailsSheet } from './profile-pet-details-sheet'
import { ProfilePetEditModal } from './profile-pet-edit-modal'
import AddPet from '@/shared/ui/Icons/AddPet'
import { styles } from './styles'
import { StyledButton } from '@/shared/ui/Button'
import { RoleTabBar } from '@/shared/ui/RoleTabBar'
import { useEffect } from 'react'
import ArrowIcon from '@/shared/ui/Icons/Arrow'
import { ProfilePetHeader } from './profile-pet-header'

type ProfileScreenProps = {
	role: ProviderRole
	onLogout: () => void
	onPressEdit?: () => void
	onPressDetails?: () => void
}

export function ProfilePetScreen({
	role,
	onLogout,
	onPressDetails,
}: ProfileScreenProps) {
	const profile = useUserProfileStore(state => state.profiles[role])
	const typedProfile = profile as PetProfile
	const [isDetailsOpen, setIsDetailsOpen] = useState(false)
	const [isEditOpen, setIsEditOpen] = useState(false)
	const [isCreateMode, setIsCreateMode] = useState(false)

	const petsList = useUserProfileStore(state => state.petsList)
	const fetchPetsList = useUserProfileStore(state => state.fetchPetsList)
	const [currentIndex, setCurrentIndex] = useState(0)

	useEffect(() => {
		if (role === UserRole.PET) {
			fetchPetsList()
		}
	}, [role, fetchPetsList])

	const emptyPet: PetProfile = {
		id: '',
		name: '',
		type: '',
		breed: '',
		age: '',
		avatarUri: null,
		description: '',
		fullDescription: '',
		action: '',
		vaccination: false,
	}

	const currentPet = isCreateMode
		? emptyPet
		: (petsList[currentIndex] as PetProfile | undefined)
	if (!currentPet) {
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

	const handlePressDetails = () => {
		onPressDetails?.()
		setIsDetailsOpen(true)
	}
	const router = useRouter()
	const handleNavigate = () => {
		router.push('/pet-owner/profile')
	}

	const canGoPrev = currentIndex > 0
	const canGoNext = currentIndex < petsList.length - 1

	const handlePrev = () => {
		if (canGoPrev) setCurrentIndex(prev => prev - 1)
	}

	const handleNext = () => {
		if (canGoNext) setCurrentIndex(prev => prev + 1)
	}

	return (
		<SafeAreaView style={styles.screen} edges={['top']}>
			<ScrollView style={styles.scrollView} contentContainerStyle={{ gap: 10 }}>
				<View style={styles.topBlock}>
					<ProfilePetHeader
						onPressEdit={() => setIsEditOpen(true)}
						onPrev={handlePrev}
						onNext={handleNext}
						canGoPrev={canGoPrev}
						canGoNext={canGoNext}
						title='Ваш питомец'
					/>
					<ProfileIdentity
						name={currentPet.name || 'Новый питомец'}
						roleLabel={PROVIDER_ROLE_LABEL[role]}
						avatarUri={currentPet.avatarUri || null}
					/>
					<ProfileTypePet type={currentPet.type || ''} />
					<ProfileBreedPet breed={currentPet.breed || ''} />
				</View>
				<View style={styles.cardsSection}>
					<ProfileDescriptionCard
						description={currentPet.description}
						onPressDetails={handlePressDetails}
					/>
					<ProfileSwitch
						caption='Есть ли прививка'
						text='Для большинства исполнителей прививка у питомца обязательна!'
					/>
					<View
						style={{
							flexDirection: 'row',
							justifyContent: 'space-between',
							width: '90%',
							marginLeft: '5%',
						}}
					>
						<StyledButton
							style={{ width: 60, height: 60 }}
							onPress={() => {
								setIsCreateMode(true)
								setIsEditOpen(true)
							}}
						>
							<AddPet color='#000000' />
						</StyledButton>
						<StyledButton style={{ width: '75%' }} onPress={handleNavigate}>
							Личный кабинет хозяина
						</StyledButton>
					</View>
				</View>
			</ScrollView>
			<ProfilePetDetailsSheet
				visible={isDetailsOpen}
				onClose={() => setIsDetailsOpen(false)}
				profile={currentPet!}
			/>
			<ProfilePetEditModal
				visible={isEditOpen}
				role={UserRole.PET}
				profile={currentPet!}
				onClose={() => {
					setIsEditOpen(false)
					setIsCreateMode(false)
				}}
			/>
		</SafeAreaView>
	)
}
