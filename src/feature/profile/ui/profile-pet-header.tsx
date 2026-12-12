import React from 'react'
import { View, Text, Pressable, StyleSheet } from 'react-native'
import ArrowIcon from '@/shared/ui/Icons/Arrow'
import ProfileEditIcon from '@/shared/ui/Icons/ProfileEdit'

type ProfilePetHeaderProps = {
	onPressEdit: () => void
	onPrev: () => void
	onNext: () => void
	canGoPrev: boolean
	canGoNext: boolean
	title?: string
}

export function ProfilePetHeader({
	onPressEdit,
	onPrev,
	onNext,
	canGoPrev,
	canGoNext,
	title = 'Ваш питомец',
}: ProfilePetHeaderProps) {
	return (
		<View style={styles.header}>
			<Pressable
				onPress={onPrev}
				disabled={!canGoPrev}
				hitSlop={10}
				style={({ pressed }) => [
					styles.arrowButton,
					pressed && canGoPrev && { opacity: 0.6 },
				]}
			>
				<View style={{ transform: [{ rotate: '90deg' }] }}>
					<ArrowIcon
						width={24}
						height={24}
						stroke={canGoPrev ? '#FEBC46' : '#9D9D9D'}
					/>
				</View>
			</Pressable>
			<Text style={styles.title}>{title}</Text>
			<View style={styles.rightSection}>
				<Pressable
					onPress={onPressEdit}
					style={({ pressed }) => [pressed && { opacity: 0.6 }]}
					hitSlop={8}
				>
					<ProfileEditIcon width={28} height={34} />
				</Pressable>
				<Pressable
					onPress={onNext}
					disabled={!canGoNext}
					hitSlop={10}
					style={({ pressed }) => [
						styles.arrowButton,
						pressed && canGoNext && { opacity: 0.6 },
					]}
				>
					<View style={{ transform: [{ rotate: '-90deg' }] }}>
						<ArrowIcon
							width={24}
							height={24}
							stroke={canGoNext ? '#FEBC46' : '#9D9D9D'}
						/>
					</View>
				</Pressable>
			</View>
		</View>
	)
}

const styles = StyleSheet.create({
	header: {
		flexDirection: 'row',
		alignItems: 'center',
		justifyContent: 'space-between',
		paddingHorizontal: 20,
		paddingVertical: 16,
		backgroundColor: '#FFFFFF',
	},
	title: {
		fontSize: 18,
		fontWeight: 'bold',
		color: '#000',
	},
	rightSection: {
		flexDirection: 'row',
		alignItems: 'center',
		gap: 20,
	},
	arrowButton: {
		justifyContent: 'center',
		alignItems: 'center',
	},
})
