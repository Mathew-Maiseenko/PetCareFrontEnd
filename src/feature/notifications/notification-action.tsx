import React from 'react'
import { View, StyleSheet, TouchableOpacity, Text, Alert } from 'react-native'
import Reject from '@/shared/ui/Icons/Reject'
import { StyledButton } from '@/shared/ui/Button'
import { useRouter } from 'expo-router'
import { acceptBooking } from '@/shared/api/notification'

type Props = {
	notificationId: string
	clientId: string
	onSuccess: () => void
}

export function NotificationAction({
	notificationId,
	clientId,
	onSuccess,
}: Props) {
	const router = useRouter()
	const handleNavigate = () => {
		router.push('/sitter/notifications/petowner')
	}

	const handleAccept = async () => {
		try {
			await acceptBooking(notificationId)
			onSuccess()
		} catch (error) {
			Alert.alert('Ошибка', 'Не удалось принять заявку')
		}
	}
	return (
		<View style={styles.container}>
			<TouchableOpacity>
				<Reject style={styles.rejectButton} />
			</TouchableOpacity>
			<TouchableOpacity>
				<StyledButton onPress={handleAccept} style={styles.acceptButton}>
					<Text style={styles.acceptButtonText}>Принять</Text>
				</StyledButton>
			</TouchableOpacity>
		</View>
	)
}

const styles = StyleSheet.create({
	container: {
		flexDirection: 'row',
		alignItems: 'center',
		gap: 15,
	},
	rejectButton: {
		width: 30,
		height: 30,
	},
	acceptButton: {
		width: 100,
		height: 37,
		paddingHorizontal: 20,
		paddingVertical: 8,
	},
	acceptButtonText: {
		fontSize: 14,
		fontWeight: '600',
		color: '#000',
	},
})
