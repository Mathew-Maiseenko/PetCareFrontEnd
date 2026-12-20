import React from 'react'
import { View, Text, StyleSheet, Image, Pressable } from 'react-native'
import { NotificationAction } from './notification-action'
import { SitterNotificationApiResponse } from '@/shared/api/notification'
import { useRouter } from 'expo-router'

type Props = {
	item: SitterNotificationApiResponse
	onUpdate: () => void
}

export const SitterNotificationRow = ({ item, onUpdate }: Props) => {
	const router = useRouter()
	const handleNavigate = () => {
		router.push(
			`/sitter/notifications/petowner?clientId=${item.clientId}` as any,
		)
	}

	return (
		<View style={styles.row}>
			<Pressable onPress={handleNavigate}>
				<View style={styles.leftContent}>
					<Image
						source={{
							uri:
								item.avatar ||
								'https://cdn-icons-png.flaticon.com/512/12828/12828286.png',
						}}
						style={styles.avatar}
					/>
					<View style={styles.textContainer}>
						<Text style={styles.name}>{item.name}</Text>
						<Text style={styles.dateValue}>{item.date}</Text>
						<Text style={styles.dateValue}>
							({item.startTime} - {item.endTime})
						</Text>
					</View>
				</View>
			</Pressable>

			<NotificationAction
				notificationId={item.id}
				clientId={item.clientId}
				onSuccess={onUpdate}
			/>
		</View>
	)
}

const styles = StyleSheet.create({
	row: {
		flexDirection: 'row',
		justifyContent: 'space-between',
		alignItems: 'center',
		marginBottom: 20,
	},
	leftContent: {
		flexDirection: 'row',
		alignItems: 'center',
		flex: 1,
	},
	avatar: {
		width: 59,
		height: 59,
		borderRadius: 50,
		marginRight: 17,
	},
	textContainer: {
		justifyContent: 'center',
	},
	name: {
		fontSize: 15,
		fontWeight: 'bold',
		color: '#000',
		marginBottom: 5,
	},
	dateValue: {
		fontSize: 13,
		color: '#A0A0A0',
	},
})
