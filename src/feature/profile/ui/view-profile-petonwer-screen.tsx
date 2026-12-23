import { useUserProfileStore } from '@/entity/user/model'
import { ProviderRole, UserOwnerProfile } from '@/entity/user/types'
import { useState, useEffect } from 'react'
import { ScrollView, View, Alert, ActivityIndicator } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'

import { PROVIDER_ROLE_LABEL } from '../lib/role-label'
import { ViewProfileHeader } from './view-profile-header'
import { ProfileIdentity } from './profile-identity'
import { ProfilePhone } from './profile-phone'
import { ProfileEditModal } from './profile-edit-modal'
import { ProfileActionsMenu } from './profile-actions-menu'
import { styles } from './styles'
import { StyledButton } from '@/shared/ui/Button'
import { RoleTabBar } from '@/shared/ui/RoleTabBar'
import { useLocalSearchParams, useRouter } from 'expo-router'
import {
	fetchClientProfile,
	ClientProfileResponse,
} from '@/shared/api/client-profile'
import { UserRole } from '@/entity/user/types'

type ProfileScreenProps = {
	role: ProviderRole
	onLogout: () => void
	onPressEdit?: () => void
	onPressDetails?: () => void
}

export function ViewProfileOwnerScreen({ role, onLogout }: ProfileScreenProps) {
	const { clientId } = useLocalSearchParams<{ clientId: string }>()

	const [profile, setProfile] = useState<ClientProfileResponse | null>(null)
	const [isLoading, setIsLoading] = useState(true)

	const router = useRouter()
	const [isMenuOpen, setIsMenuOpen] = useState(false)

	useEffect(() => {
		const loadProfile = async () => {
			if (!clientId) {
				Alert.alert('Ошибка', 'ID клиента не передан')
				router.back()
				return
			}
			try {
				const data = await fetchClientProfile(clientId)
				setProfile(data)
			} catch (error) {
				console.error('Ошибка загрузки профиля клиента:', error)
				Alert.alert('Ошибка', 'Не удалось загрузить профиль')
				router.back()
			} finally {
				setIsLoading(false)
			}
		}

		loadProfile()
	}, [clientId])

	const handleNavigate = () => {
		router.push(
			`/sitter/notifications/petowner/pet?clientId=${clientId}` as any,
		)
	}

	const handleShare = () => {
		console.log('Поделиться')
		setIsMenuOpen(false)
	}

	const handleBlock = () => {
		console.log('Заблокировать')
		setIsMenuOpen(false)
	}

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

	if (!profile) return null

	return (
		<SafeAreaView style={styles.screen} edges={['top']}>
			<ScrollView style={styles.scrollView} contentContainerStyle={{ gap: 10 }}>
				<View style={styles.topBlock}>
					<ViewProfileHeader
						onPressBack={() => router.back()}
						onPressMenu={() => setIsMenuOpen(true)}
					/>
					<ProfileIdentity
						name={profile.name || 'Без имени'}
						roleLabel={PROVIDER_ROLE_LABEL[UserRole.PET_OWNER]}
						avatarUri={profile.avatar}
					/>
					<ProfilePhone phone={profile.phone} />
				</View>
				<StyledButton
					style={{ width: '90%', marginLeft: '5%' }}
					onPress={handleNavigate}
				>
					Личный кабинет питомца
				</StyledButton>
			</ScrollView>
			<ProfileActionsMenu
				visible={isMenuOpen}
				onClose={() => setIsMenuOpen(false)}
				onShare={handleShare}
				onBlock={handleBlock}
			/>
		</SafeAreaView>
	)
}
