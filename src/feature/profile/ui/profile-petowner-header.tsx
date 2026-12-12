import ProfileEditIcon from '@/shared/ui/Icons/ProfileEdit'
import { Pressable, Text, View } from 'react-native'

import { styles } from './styles'
import SettingsIcon from '@/shared/ui/Icons/Settings'
import { router } from 'expo-router'

type ProfileHeaderProps = {
	onLogout: () => void
	onPressEdit?: () => void
}

export function ProfileOwnerHeader({
	onLogout,
	onPressEdit,
}: ProfileHeaderProps) {
	return (
		<View style={styles.header}>
			<Text style={styles.title}>Профиль</Text>
			<View style={styles.headerActions}>
				<Pressable
					onPress={onPressEdit}
					style={({ pressed }) => [
						styles.headerButton,
						pressed && { opacity: 0.6 },
					]}
					hitSlop={8}
				>
					<ProfileEditIcon width={28} height={34} />
				</Pressable>
				<Pressable
					onPress={() => router.push('/pet-owner/settings')}
					style={({ pressed }) => [
						styles.headerButton,
						pressed && { opacity: 0.6 },
					]}
					hitSlop={8}
				>
					<SettingsIcon width={28} height={30} />
				</Pressable>
			</View>
		</View>
	)
}
