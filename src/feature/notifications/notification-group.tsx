import React from 'react'
import { View, Text, StyleSheet } from 'react-native'
import { NotificationGroupType } from '@/entity/notifications/types'
import { NotificationRow } from './notification-row'
import { SitterNotificationApiResponse } from '@/shared/api/notification'

type Props = {
	group: {
		title: string
		data: SitterNotificationApiResponse[]
	}
}

export const NotificationGroup = ({ group }: Props) => {
	return (
		<View style={styles.group}>
			<Text style={styles.groupTitle}>{group.title}</Text>
			{group.data.map(item => (
				<NotificationRow key={item.id} item={item} />
			))}
		</View>
	)
}

const styles = StyleSheet.create({
	group: {
		marginBottom: 31,
	},
	groupTitle: {
		fontSize: 20,
		fontWeight: 'bold',
		color: '#000',
		marginBottom: 23,
	},
})
