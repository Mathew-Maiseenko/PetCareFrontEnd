import React from 'react'
import {
	View,
	Text,
	StyleSheet,
	ScrollView,
	Alert,
	ActivityIndicator,
} from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import { DATA_SITTER_NOTIFICATIONS } from '@/entity/notifications/model'
import { SitterNotificationRow } from './sitter-notification-row'
import {
	fetchNotifications,
	SitterNotificationApiResponse,
} from '@/shared/api/notification'
import { useState, useEffect } from 'react'

export function SitterNotificationsScreen() {
	const [notifications, setNotifications] = useState<
		SitterNotificationApiResponse[]
	>([])
	const [isLoading, setIsLoading] = useState(true)

	useEffect(() => {
		loadData()
	}, [])

	const loadData = async () => {
		try {
			setIsLoading(true)
			const data = await fetchNotifications('new')
			setNotifications(data)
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
				<Text style={styles.groupTitle}>Недавнее</Text>
				{notifications.length === 0 ? (
					<Text
						style={{ textAlign: 'center', color: '#A0A0A0', marginTop: 20 }}
					>
						Новых уведомлений нет
					</Text>
				) : (
					notifications.map(item => (
						<SitterNotificationRow
							key={item.id}
							item={item}
							onUpdate={loadData}
						/>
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
	groupTitle: {
		fontSize: 20,
		fontWeight: 'bold',
		color: '#000',
		marginBottom: 23,
		marginTop: 32,
	},
})
