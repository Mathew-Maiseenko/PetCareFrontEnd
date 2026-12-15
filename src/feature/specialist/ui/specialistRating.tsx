import { View, Text, StyleSheet } from 'react-native'
import StarIcon from '@/shared/ui/Icons/Star'
import { Colors, Fonts } from '@/shared/styles'

type Props = {
    rating: number
    reviewsCount: number
}

export function SpecialistRating({ rating, reviewsCount }: Props) {
    return (
        <View style={styles.ratingRow}>
            <Text style={styles.ratingValue}>{rating.toFixed(1)}</Text>
            <View style={styles.starsRow}>
                {[1, 2, 3, 4, 5].map((star) => (
                    <StarIcon key={star} color={star <= Math.floor(rating) ? "#DD991E" : "#EBEBEB"} />
                ))}
            </View>
            <Text style={styles.reviewsCount}>Количество отзывов: {reviewsCount}</Text>
        </View>
    )
}

const styles = StyleSheet.create({
    ratingRow: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        alignItems: 'center',
        gap: 8
    },
    ratingValue: {
        fontSize: 20,
        fontFamily: Fonts.sans,
        color: Colors.textPrimary
    },
    starsRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 4
    },
    reviewsCount: {
        fontSize: 15,
        fontFamily: Fonts.sans,
        color: Colors.placeholder,
        width: '100%',
    }
})