import React, { useState, useEffect } from 'react'
import {
	View,
	Text,
	StyleSheet,
	ScrollView,
	Alert,
	ActivityIndicator,
} from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import { DATA_NOTIFICATIONS } from '@/entity/notifications/model'
import { NotificationGroup } from './notification-group'
import { RoleTabBar } from '@/shared/ui/RoleTabBar'
import {
	fetchNotifications,
	SitterNotificationApiResponse,
} from '@/shared/api/notification'

type NotificationGroupType = {
	title: string
	data: SitterNotificationApiResponse[]
}

export function NotificationsScreen() {
	const [groups, setGroups] = useState<NotificationGroupType[]>([])
	const [isLoading, setIsLoading] = useState(true)

	useEffect(() => {
		loadData()
	}, [])

	const loadData = async () => {
		try {
			setIsLoading(true)

			const [newNotifs, olderNotifs] = await Promise.all([
				fetchNotifications('new'),
				fetchNotifications('older'),
			])

			const newGroups: NotificationGroupType[] = []

			if (newNotifs.length > 0) {
				newGroups.push({ title: 'Недавнее', data: newNotifs })
			}
			if (olderNotifs.length > 0) {
				newGroups.push({ title: 'Ранее', data: olderNotifs })
			}

			setGroups(newGroups)
		} catch (error) {
			console.error('Ошибка загрузки:', error)
			Alert.alert('Ошибка', 'Не удалось загрузить уведомления')
		} finally {
			setIsLoading(false)
		}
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

	return (
		<SafeAreaView style={styles.screen} edges={['top']}>
			<View style={styles.header}>
				<Text style={styles.headerTitle}>Уведомления</Text>
			</View>

			<ScrollView contentContainerStyle={styles.scrollContent}>
				{groups.length === 0 ? (
					<Text
						style={{ textAlign: 'center', color: '#A0A0A0', marginTop: 20 }}
					>
						Уведомлений нет
					</Text>
				) : (
					groups.map((group, index) => (
						<NotificationGroup key={index} group={group} />
					))
				)}
			</ScrollView>
		</SafeAreaView>
	)
}

const styles = StyleSheet.create({
	screen: {
		flex: 1,
		backgroundColor: '#FFFFFF',
	},
	header: {
		paddingHorizontal: 20,
		paddingVertical: 15,
	},
	headerTitle: {
		fontSize: 24,
		fontWeight: 'bold',
		color: '#000',
	},
	scrollContent: {
		paddingHorizontal: 20,
		paddingBottom: 20,
	},
})
