import React from 'react'
import { View, Text, StyleSheet, Image } from 'react-native'
import { NotificationItem } from '@/entity/notifications/types'
import { StatusBadge } from './status-badge'
import { SitterNotificationApiResponse } from '@/shared/api/notification'
import { resolveApiMediaUrl } from '@/shared/api/resolve-media-url'

type Props = {
	item: SitterNotificationApiResponse
}

export const NotificationRow = ({ item }: Props) => {
	const timeDisplay =
		item.startTime && item.endTime
			? `(${item.startTime} - ${item.endTime})`
			: ''

	const avatarUrl = resolveApiMediaUrl(item.avatar)

	const getStatusText = () => {
		switch (item.bookingStatus) {
			case 'PENDING':
				return 'Ожидание'
			case 'ACCEPTED':
				return 'Принято'
			case 'REJECTED':
				return 'Отказано'
			case 'CANCELLED':
				return 'Отменено'
			case 'COMPLETED':
				return 'Завершено'
			default:
				return 'Ожидание'
		}
	}

	return (
		<View style={styles.row}>
			<Image
				source={{
					uri:
						avatarUrl ||
						'https://cdn-icons-png.flaticon.com/512/12828/12828286.png',
				}}
				style={styles.avatar}
			/>
			<View style={styles.textContainer}>
				<Text style={styles.name}>{item.name}</Text>
				<Text style={styles.dateValue}>
					Забронировано на {item.date} ({timeDisplay})
				</Text>
			</View>
			<StatusBadge status={getStatusText() as any} />
		</View>
	)
}

const styles = StyleSheet.create({
	row: {
		flexDirection: 'row',
		justifyContent: 'space-between',
		alignItems: 'center',
		marginBottom: 16,
	},
	avatar: {
		width: 59,
		height: 59,
		borderRadius: 50,
		marginRight: 12,
	},
	textContainer: {
		justifyContent: 'center',
		width: 160,
		flex: 1,
	},
	name: {
		fontSize: 15,
		fontWeight: 'bold',
		color: '#000',
		marginBottom: 2,
	},
	dateValue: {
		fontSize: 13,
		color: '#8D8B8B',
	},
})
