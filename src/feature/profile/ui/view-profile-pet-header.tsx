import React from 'react'
import { View, Text, StyleSheet, Pressable } from 'react-native'
import ArrowIcon from '@/shared/ui/Icons/Arrow'

type ScreenHeaderProps = {
	onPressBack: () => void
	onPrev?: () => void
	onNext?: () => void
	canGoPrev?: boolean
	canGoNext?: boolean
}

export function ViewProfilePetHeader({
	onPressBack,
	onPrev,
	onNext,
	canGoPrev = false,
	canGoNext = false,
}: ScreenHeaderProps) {
	return (
		<View style={styles.header}>
			<Pressable onPress={onPrev} disabled={!canGoPrev} hitSlop={10}>
				<View style={{ transform: [{ rotate: '90deg' }] }}>
					<ArrowIcon
						width={24}
						height={24}
						stroke={canGoPrev ? '#FEBC46' : '#D3D3D3'}
					/>
				</View>
			</Pressable>
			<View style={styles.center}>
				<Text style={styles.title}>Питомец</Text>
			</View>
			<Pressable onPress={onNext} disabled={!canGoNext} hitSlop={10}>
				<View style={{ transform: [{ rotate: '-90deg' }] }}>
					<ArrowIcon
						width={24}
						height={24}
						stroke={canGoNext ? '#FEBC46' : '#D3D3D3'}
					/>
				</View>
			</Pressable>
		</View>
	)
}

const styles = StyleSheet.create({
	header: {
		flexDirection: 'row',
		alignItems: 'center',
		justifyContent: 'space-between',
		backgroundColor: '#FFFFFF',
	},
	center: {
		flex: 3,
	},
	title: {
		fontSize: 24,
		fontWeight: 'bold',
		color: '#000000',
	},
})
