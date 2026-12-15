import { View, Text, StyleSheet, Pressable, ScrollView, Image, ActivityIndicator } from 'react-native'
import BackArrowIcon from '@/shared/ui/Icons/BackButton'
import StarIcon from '@/shared/ui/Icons/Star'
import { Colors, Fonts } from '@/shared/styles'
import { router, useLocalSearchParams } from 'expo-router'
import { useEffect, useState } from 'react'
import { fetchMasterReviews, MasterReviewsDto } from '../api/service-reviews'
import { resolveApiMediaUrl } from '@/shared/api/resolve-media-url'

const DEFAULT_AVATAR = require('@/assets/images/default_avatar.png');

export function ReviewsSheet() {
    const { id } = useLocalSearchParams()
    const [reviews, setReviews] = useState<MasterReviewsDto | null>(null)
    const [loading, setLoading] = useState(true)
    useEffect(() => {
        if (!id) {
            return;
        }
        fetchMasterReviews(id as string)
            .then(data => {
                setReviews(data)
                setLoading(false)
            })
            .catch(err => {
                console.error('Ошибка загрузки отзывов', err)
                setLoading(false)
            })
    }, [id])

    if (loading) {
        return <ActivityIndicator style={{ flex: 1, justifyContent: 'center' }} />
    }

    if (!reviews) {
        return <Text style={{ textAlign: 'center', marginTop: 50 }}>Отзывов пока нет</Text>
    }

    return (
        <View style={styles.container}>
            <View style={styles.headerCard}>
                <View style={styles.header}>
                    <Pressable onPress={() => router.back()}>
                        <BackArrowIcon />
                    </Pressable>
                    <Text style={styles.headerTitle}>Отзывы</Text>
                    <View style={{ width: 24 }} />
                </View>

                <View style={styles.ratingContainer}>
                    <View style={styles.ratingTopRow}>
                        <Text style={styles.ratingValue}>{reviews.averageRating.toFixed(1)}</Text>
                        <View style={styles.headerStars}>
                            {[1, 2, 3, 4, 5].map((star) => (
                                <StarIcon key={star} width={21} height={21} color={star <= Math.floor(reviews.averageRating) ? "#DD991E" : "#EBEBEB"} />
                            ))}
                        </View>
                    </View>
                    <Text style={styles.reviewsCount}>{reviews.total} отзыва</Text>
                </View>
            </View>
            <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
                {reviews.items.map((review) => {
                    let avatarSource = DEFAULT_AVATAR;
                    if (review.authorAvatar) {
                        const url = resolveApiMediaUrl(review.authorAvatar);
                        if (url) {
                            avatarSource = { uri: url };
                        }
                    }
                    return (
                        <View key={review.id} style={[styles.card, !review.text || review.text.trim() === '' ? { paddingBottom: 12 } : {}]}>
                            <View style={styles.reviewHeader}>
                                <Image source={avatarSource} style={styles.avatar} />
                                <View style={styles.reviewRightSide}>
                                    <View>
                                        <Text style={styles.userName}>{review.authorName}</Text>
                                        <View style={styles.starsRow}>
                                            {[1, 2, 3, 4, 5].map((star) => (
                                                <StarIcon key={star} width={18} height={18} color={star <= review.rating ? "#DD991E" : "#EBEBEB"} />
                                            ))}
                                        </View>
                                    </View>
                                    {review.text && review.text.trim() !== '' && (
                                        <View style={styles.reviewTextContainer}>
                                            <Text style={styles.reviewText}>{review.text}</Text>
                                        </View>
                                    )}
                                </View>
                            </View>
                        </View>
                    );
                })}
            </ScrollView>
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#F2F2F2',
    },
    card: {
        backgroundColor: Colors.backgroundPrimary,
        borderRadius: 16,
        paddingHorizontal: 24,
        paddingBottom: 16,
        marginTop: 10
    },
    headerCard: {
        backgroundColor: Colors.backgroundPrimary,
        borderRadius: 16,
        paddingHorizontal: 24,
        paddingBottom: 24,
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingTop: 58,
    },
    headerTitle: {
        fontSize: 24,
        fontFamily: Fonts.sansBold,
        color: Colors.textPrimary,
    },
    ratingBlock: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
    },
    ratingContainer: {
        marginTop: 40,
    },
    ratingTopRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 9,
    },
    ratingValue: {
        fontSize: 24,
        fontFamily: Fonts.sansBold,
        color: Colors.textPrimary,
    },
    headerStars: {
        flexDirection: 'row',
        gap: 2,
    },
    reviewsCount: {
        fontSize: 15,
        fontFamily: Fonts.sans,
        color: Colors.placeholder,
    },
    scrollContent: {
        paddingBottom: 5,
    },
    reviewHeader: {
        flexDirection: 'row',
        paddingTop: 16,
        alignItems: 'flex-start',
        paddingBottom: 3
    },
    reviewRightSide: {
        flex: 1,
    },
    userRow: {
        marginTop: 12,
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 12,
    },
    avatar: {
        width: 48,
        height: 48,
        borderRadius: 24,
        marginRight: 18,
    },
    userName: {
        fontSize: 18,
        fontFamily: Fonts.sansBold,
        color: Colors.textPrimary,
        marginBottom: 5
    },
    starsRow: {
        flexDirection: 'row',
        marginBottom: 12,
        gap: 4,
    },
    reviewTextContainer: {
        marginTop: 4,
    },
    reviewText: {
        fontSize: 15,
        fontFamily: Fonts.sans,
        color: Colors.textPrimary,
        lineHeight: 22,
    }
})