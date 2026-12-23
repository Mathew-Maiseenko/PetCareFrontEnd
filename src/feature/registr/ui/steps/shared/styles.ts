import { StyleSheet } from 'react-native'
import { Colors, Fonts } from '@/shared/styles'

export const stepFormStyles = StyleSheet.create({
	root: {
		flex: 1,
		width: '100%',
		justifyContent: 'space-between',
		alignItems: 'center',
	},
	form: {
		width: '100%',
		justifyContent: 'flex-start',
		alignItems: 'center',
		flexDirection: 'column',
		gap: 24,
	},
	field: {
		width: '100%',
	},
	error: {
		color: 'red',
		fontSize: 14,
		marginTop: 8,
		alignSelf: 'flex-start',
	},
	title: {
        fontSize: 24,
        fontFamily: Fonts.sansBold,
        color: Colors.textPrimary,
		alignSelf: 'flex-start',
    },
})
