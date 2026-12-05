import { StyleSheet } from 'react-native'

import { Colors, Fonts } from '@/shared/styles'

export const styles = StyleSheet.create({
	sheet: {
		flex: 1,
		width: '100%',
		paddingHorizontal: 20,
		paddingTop: 16,
		alignItems: 'stretch',
	},
	header: {
		width: '100%',
		flexDirection: 'row',
		justifyContent: 'flex-end',
		marginBottom: 8,
	},
	closeButton: {
		padding: 4,
	},
	profileColumn: {
		width: '100%',
		alignItems: 'center',
		marginBottom: 28,
	},
	avatar: {
		width: 144,
		height: 144,
		borderRadius: 72,
		backgroundColor: Colors.backgroundGrouped,
		marginBottom: 12,
	},
	providerName: {
		fontFamily: Fonts.sansBold,
		fontSize: 18,
		color: Colors.textPrimary,
		marginBottom: 4,
		textAlign: 'center',
	},
	providerHint: {
		fontFamily: Fonts.sans,
		fontSize: 14,
		color: Colors.textSecondary,
		textAlign: 'center',
	},
	title: {
		fontFamily: Fonts.sansBold,
		fontSize: 22,
		color: Colors.textPrimary,
		marginBottom: 20,
		textAlign: 'center',
	},
	starsRow: {
		width: '100%',
		flexDirection: 'row',
		alignItems: 'center',
		justifyContent: 'center',
		gap: 10,
		marginBottom: 24,
	},
	starButton: {
		padding: 2,
	},
	commentInput: {
		width: '100%',
		minHeight: 120,
		borderWidth: 1,
		borderColor: Colors.borderPrimary,
		borderRadius: 16,
		paddingHorizontal: 16,
		paddingVertical: 12,
		fontFamily: Fonts.sans,
		fontSize: 16,
		color: Colors.textPrimary,
		textAlignVertical: 'top',
		marginBottom: 24,
	},
	submitWrap: {
		width: '100%',
		marginTop: 'auto',
		paddingBottom: 8,
	},
})