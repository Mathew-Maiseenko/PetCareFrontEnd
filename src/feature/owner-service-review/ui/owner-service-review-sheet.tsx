import { resolveApiMediaUrl } from '@/shared/api/resolve-media-url'
import { BottomSheet } from '@/shared/ui/BottomSheet'
import { StyledButton } from '@/shared/ui/Button'
import CloseIcon from '@/shared/ui/Icons/Close'
import StarIcon from '@/shared/ui/Icons/Star'
import { Colors } from '@/shared/styles'
import { Image, Pressable, Text, TextInput, View } from 'react-native'

import { PendingServiceReview } from '../model/types'
import { styles } from './styles'

const STAR_INACTIVE = '#E5E5E5'
const STAR_ACTIVE = Colors.iconAccent
const STAR_SIZE = 48

type OwnerServiceReviewSheetProps = {
	visible: boolean
	pending: PendingServiceReview | null
	rating: number
	comment: string
	isSubmitting: boolean
	onRatingChange: (rating: number) => void
	onCommentChange: (comment: string) => void
	onSubmit: () => void
	onDismiss: () => void
}

export function OwnerServiceReviewSheet({
	visible,
	pending,
	rating,
	comment,
	isSubmitting,
	onRatingChange,
	onCommentChange,
	onSubmit,
	onDismiss,
}: OwnerServiceReviewSheetProps) {
	if (!pending) {
		return null
	}

	const avatarUri = resolveApiMediaUrl(pending.providerAvatarUrl)

	return (
		<BottomSheet visible={visible} onClose={onDismiss} heightFactor={0.82}>
			<View style={styles.sheet}>
				<View style={styles.header}>
					<Pressable
						onPress={onDismiss}
						hitSlop={8}
						style={({ pressed }) => [
							styles.closeButton,
							pressed && { opacity: 0.6 },
						]}
					>
						<CloseIcon width={22} height={22} />
					</Pressable>
				</View>

				<View style={styles.profileColumn}>
					{avatarUri ? (
						<Image source={{ uri: avatarUri }} style={styles.avatar} />
					) : (
						<View style={styles.avatar} />
					)}
					<Text style={styles.providerName}>{pending.providerName}</Text>
					<Text style={styles.providerHint}>Оцените работу мастера</Text>
				</View>

				<Text style={styles.title}>Как всё прошло?</Text>

				<View style={styles.starsRow}>
					{[1, 2, 3, 4, 5].map(star => (
						<Pressable
							key={star}
							onPress={() => onRatingChange(star)}
							style={styles.starButton}
							hitSlop={4}
						>
							<StarIcon
								width={STAR_SIZE}
								height={STAR_SIZE}
								color={star <= rating ? STAR_ACTIVE : STAR_INACTIVE}
							/>
						</Pressable>
					))}
				</View>

				<TextInput
					style={styles.commentInput}
					placeholder='Расскажите подробнее о вашем опыте...'
					placeholderTextColor={Colors.placeholder}
					multiline
					value={comment}
					onChangeText={onCommentChange}
					editable={!isSubmitting}
				/>

				<View style={styles.submitWrap}>
					<StyledButton
						full
						disabled={rating < 1 || isSubmitting}
						onPress={onSubmit}
					>
						Отправить
					</StyledButton>
				</View>
			</View>
		</BottomSheet>
	)
}