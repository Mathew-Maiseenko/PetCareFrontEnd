import { View, Text, ScrollView, StyleSheet, Pressable, ActivityIndicator, Image, Alert } from 'react-native'
import { useState, useEffect } from 'react'
import { Colors, Fonts } from '@/shared/styles'
import { ProfileDescriptionCard } from '@/feature/profile/ui/profile-description-card'
import { ProfileIdentity } from '@/feature/profile/ui/profile-identity'
import { ProfileDetailsSheet } from '@/feature/profile/ui/profile-details-sheet'

import { SpecialistHeader } from './specialistHeader'
import { SpecialistRating } from './specialistRating'
import { SpecialistCalendar } from './specialistCalendar'
import { SpecialistFooter } from './specialistFooter'
import SpecialistMenuSheet from './specialistMenuSheet'
import { CalendarSheet } from './calendarSheet'
import { router, useLocalSearchParams } from 'expo-router'
import { fetchMasterDetails, MasterDetailsDto } from '../api/service-specialist'
import { resolveApiMediaUrl } from '@/shared/api/resolve-media-url'
import { UserProfile } from '@/entity/user/types'
import { fetchFavorites, addToFavorites, removeFromFavorites } from '@/feature/favorites/api/service-favorites'
import { blockUser, fetchBlocked, unblockUser } from '@/feature/blocked/api/service-blocked'
import { fetchBusyDays } from '../api/service-busy-days'
import axios from 'axios'

const getRoleName = (role: string) => {
    if (role === 'pet_nurse') {
        return 'Зооняня';
    }
    if (role === 'pet_hotel') {
        return 'Зоогостиница';
    }
    return role;
};
const defaultAvatarSource = Image.resolveAssetSource(require('@/assets/images/default_avatar.png'));
const defaultAvatarUrl = defaultAvatarSource.uri;

const getDateRange = () => {
    const now = new Date();
    const year = now.getFullYear();
    const month = now.getMonth();
    const fromDate = new Date(year, month - 1, 1);
    const toDate = new Date(year, month + 2, 0);
    const format = (date: Date) => {
        const y = date.getFullYear();
        const m = String(date.getMonth() + 1).padStart(2, '0');
        const d = String(date.getDate()).padStart(2, '0');
        return `${y}-${m}-${d}`;
    };
    return {
        from: format(fromDate),
        to: format(toDate),
        months: [new Date(year, month - 1, 1), new Date(year, month, 1), new Date(year, month + 1, 1)]
    };
}
export function SpecialistScreen() {
    const { id } = useLocalSearchParams()
    const [isInfoOpen, setIsInfoOpen] = useState(false)
    const [isMenuOpen, setIsMenuOpen] = useState(false)
    const [isCalendarOpen, setIsCalendarOpen] = useState(false)
    const [headerHeight, setHeaderHeight] = useState(0)
    const [master, setMaster] = useState<MasterDetailsDto | null>(null)
    const [loading, setLoading] = useState(true)
    const [isFavorite, setIsFavorite] = useState(false)
    const [busyDates, setBusyDates] = useState<string[]>()
    const [months, setMonths] = useState<Date[]>([])
    const [isBlocked, setIsBlocked] = useState(false)
    useEffect(() => {
        if (!id) {
            return;
        }
        fetchMasterDetails(id as string)
            .then(data => {
                setMaster(data)
                setLoading(false)
            })
            .catch(err => {
                console.error('Ошибка загрузки карточки', err)
                setLoading(false)
            })
    }, [id])

    useEffect(() => {
        if (!id) {
            return;
        }
        fetchFavorites()
            .then(data => {
                const found = data.some(fav => fav.id === id)
                setIsFavorite(found)
            })
            .catch(err => console.error('Ошибка загрузки избранного', err))
    }, [id])

    useEffect(() => {
        if (!id) {
            return;
        }
        const { from, to, months: m } = getDateRange();
        setMonths(m);
        fetchBusyDays(id as string, from, to)
            .then(data => {
                setBusyDates(data.map(item => item.date))
            })
            .catch(err => console.error('Ошибка загрузки занятых дней', err))
    }, [id])

    const toggleFavorite = async () => {
        if (!id) {
            return;
        }
        try {
            if (isFavorite) {
                await removeFromFavorites(id as string)
            }
            else {
                await addToFavorites({ masterId: id as string })
            }
            setIsFavorite(!isFavorite)
        }
        catch (err: unknown) {
            if (axios.isAxiosError(err) && err.response?.status === 400) {
                Alert.alert('Ошибка', 'Нельзя добавить в избранное заблокированного пользователя');
            }
            else {
                console.error('Ошибка при изменении избранного', err)
            }
        }
    }

    useEffect(() => {
        if (!id) {
            return;
        }
        fetchBlocked()
            .then(data => {
                setIsBlocked(data.some(b => b.id === id))
            })
            .catch(err =>
                console.error('Ошибка загрузки блокировок', err)
            )
    }, [id])


    const handleBlock = async () => {
        if (!id) {
            return;
        }
        try {
            if (isBlocked) {
                await unblockUser(id as string);
                setIsBlocked(false);
                Alert.alert('Сообщение', `Пользователь ${master?.name} разблокирован`);
            }
            else {
                await blockUser({ blockedId: id as string });
                setIsBlocked(true);
                Alert.alert('Сообщение', `Заблокирован ${master?.name}`);
            }
        }
        catch (err) {
            console.error('Ошибка блокировки', err);
        }
    };

    if (loading) {
        return <ActivityIndicator style={{ flex: 1, justifyContent: 'center' }} />
    }

    if (!master) {
        return <Text style={{ textAlign: 'center', marginTop: 50 }}>Специалист не найден</Text>
    }
    const month = new Date().toLocaleString('ru-RU', { month: 'long' });
    const currentMonth = month.charAt(0).toUpperCase() + month.slice(1);
    const profileForSheet: UserProfile = {
        name: master.name,
        firstName: master.name,
        birthDate: '',
        phone: master.phone,
        avatarUri: master.avatar || null,
        description: master.description || '',
        fullDescription: master.description || '',
        rating: master.rating,
        reviewsCount: 0,
        services: master.services || [],
        workCities: master.city ? [master.city] : [],
        priceFrom: Number(master.price || 0),
    }
    let avatarUrl = defaultAvatarUrl;
    if (master.avatar) {
        avatarUrl = resolveApiMediaUrl(master.avatar) || defaultAvatarUrl;
    }
    return (
        <View style={styles.container}>
            <View style={styles.fixedHeader} onLayout={(event) => setHeaderHeight(event.nativeEvent.layout.height)}>
                <SpecialistHeader onPressMenu={() => setIsMenuOpen(true)} onPressHeart={toggleFavorite} isFavorite={isFavorite} />
            </View>
            <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={[styles.scrollContent, { paddingTop: headerHeight - 50 }]}>
                <View style={[styles.card, styles.headerCard]}>
                    <ProfileIdentity
                        name={master.name.toUpperCase()}
                        roleLabel={getRoleName(master.role)}
                        avatarUri={avatarUrl}
                    />
                </View>
                <View style={{ marginBottom: 8 }}>
                    <ProfileDescriptionCard
                        description={master.description || 'Описание отсутствует'}
                        onPressDetails={() => setIsInfoOpen(true)}
                    />
                </View>
                <Pressable style={styles.card} onPress={() => router.push(`/pet-owner/reviews?id=${master.id}`)}>
                    <Text style={styles.sectionTitle}>Отзывы</Text>
                    <SpecialistRating rating={master.rating} reviewsCount={master.reviewsCount} />
                </Pressable>
                <Pressable style={styles.calendarCard} onPress={() => setIsCalendarOpen(true)}>
                    <View style={styles.calendarHeader}>
                        <Text style={styles.sectionTitle}>Календарь</Text>
                        <Text style={styles.month}>{currentMonth}</Text>
                    </View>
                    <View pointerEvents="none">
                        <SpecialistCalendar busyDates={busyDates} />
                    </View>
                </Pressable>

            </ScrollView>

            <SpecialistFooter price={`${master.price} BYN/час`} onPress={() => setIsCalendarOpen(true)} />
            <ProfileDetailsSheet
                visible={isInfoOpen}
                onClose={() => setIsInfoOpen(false)}
                profile={profileForSheet}
            />
            <SpecialistMenuSheet
                visible={isMenuOpen}
                onClose={() => setIsMenuOpen(false)}
                onBlock={handleBlock}
                isBlocked={isBlocked}
                masterName={master.name}
                masterId={master.id}
            />
            <CalendarSheet
                visible={isCalendarOpen}
                onClose={() => setIsCalendarOpen(false)}
                busyDates={busyDates}
                months={months}
                price={master.price}
                masterId={master.id}
            />
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#F2F2F2'
    },
    fixedHeader: {
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        paddingTop: 58,
        paddingHorizontal: 24,
        backgroundColor: Colors.backgroundPrimary,
        zIndex: 10,
    },
    scrollContent: {
        paddingBottom: 20
    },
    card: {
        backgroundColor: Colors.backgroundPrimary,
        borderRadius: 16,
        paddingHorizontal: 24,
        paddingTop: 16,
        paddingBottom: 16,
        marginBottom: 8,
    },
    headerCard: {
        paddingTop: 58,
        paddingBottom: 24,
        marginBottom: 10,
    },
    sectionTitle: {
        fontSize: 20,
        fontFamily: Fonts.sansBold,
        color: Colors.textPrimary,
        marginBottom: 12
    },
    month: {
        fontSize: 20,
        fontFamily: Fonts.sansBold,
        color: Colors.textPrimary
    },
    calendarCard: {
        backgroundColor: Colors.backgroundPrimary,
        borderRadius: 16,
        paddingTop: 16,
        paddingBottom: 16,
        marginBottom: 10,
        overflow: 'hidden',
    },
    calendarHeader: {
        paddingHorizontal: 24
    },
})