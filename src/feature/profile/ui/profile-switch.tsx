import React, { useState } from 'react'
import { Text, View, StyleSheet } from 'react-native'
import { Switch } from 'react-native'
import { Colors } from '@/shared/styles'

type ProfileSwitchProps = {
	caption: string
	text: string
}

export function ProfileSwitch({ caption, text }: ProfileSwitchProps) {
	const [isNotificationsEnabled, setIsNotificationsEnabled] = useState(false)

	return (
		<View style={styles.notificationSection}>
			<View style={styles.notificationTextContainer}>
				<Text style={styles.notificationTitle}>{caption}</Text>
				<Text style={styles.notificationSubtitle}>{text}</Text>
			</View>
			<Switch
				value={isNotificationsEnabled}
				onValueChange={() => setIsNotificationsEnabled(!isNotificationsEnabled)}
				trackColor={{
					false: Colors.placeholder,
					true: Colors.buttonPrimary,
				}}
				thumbColor={Colors.backgroundPrimary}
				ios_backgroundColor={Colors.placeholder}
				style={{ transform: [{ scaleX: 1.4 }, { scaleY: 1.4 }] }}
			/>
		</View>
	)
}

const styles = StyleSheet.create({
	notificationSection: {
		flexDirection: 'row',
		justifyContent: 'space-between',
		alignItems: 'center',
		paddingHorizontal: 20,
		paddingVertical: 16,
		borderRadius: 15,
		backgroundColor: '#FFFFFF',
	},
	notificationTextContainer: {
		flex: 1,
		paddingRight: 15,
	},
	notificationTitle: {
		fontSize: 20,
		fontWeight: '600',
		color: '#000000',
		marginBottom: 4,
	},
	notificationSubtitle: {
		fontSize: 15,
		color: '#B5B5B5',
		lineHeight: 18,
	},
})
