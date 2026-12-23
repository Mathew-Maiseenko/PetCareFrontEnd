import { View, Text, StyleSheet, Pressable, ActivityIndicator } from 'react-native'
import { BottomSheet } from '@/shared/ui/BottomSheet'
import CloseIcon from '@/shared/ui/Icons/Close'
import PlusIcon from '@/shared/ui/Icons/Plus'
import { Colors, Fonts } from '@/shared/styles'
import { router } from 'expo-router'
import { useState, useEffect } from 'react'
import { fetchEventsByDate, EventDto } from '../api/service-events'

type Props = {
    visible: boolean
    onClose: () => void
    date: string | null
}

export function DayEventsSheet({ visible, onClose, date }: Props) {
    const [events, setEvents] = useState<EventDto[]>([])
    const [loading, setLoading] = useState(false)

    useEffect(() => {
        if (visible && date) {
            setLoading(true);
            fetchEventsByDate(date)
                .then(data => {
                    setEvents(data);
                    setLoading(false);
                })
                .catch(err => {
                    console.error('Ошибка загрузки событий', err);
                    setLoading(false);
                });
        }
    }, [visible, date]);

    if (date === null) {
        return null;
    }
    const months = ['января', 'февраля', 'марта', 'апреля', 'мая', 'июня', 'июля', 'августа', 'сентября', 'октября', 'ноября', 'декабря']
    const [year, month, day] = date.split('-')
    const formattedDate = `${parseInt(day)} ${months[parseInt(month) - 1]}`
    const urlDate = `${day}.${month}.${year}`
    const hasEvents = events.length > 0
    const heightFactor = hasEvents ? Math.min(0.2 + events.length * 0.06, 0.4) : 0.21
    return (
        <BottomSheet visible={visible} onClose={onClose} heightFactor={heightFactor}>
            <View style={styles.sheet}>
                <View style={styles.header}>
                    <Text style={styles.title}>{formattedDate}</Text>
                    <Pressable onPress={onClose}>
                        <CloseIcon width={24} height={24} color={Colors.placeholder} />
                    </Pressable>
                </View>
                {loading ? (
                    <ActivityIndicator style={{ marginVertical: 20 }} />
                ) : hasEvents ? (
                    <View style={styles.eventsList}>
                        {events.map((event) => (
                            <View key={event.id} style={styles.eventRow}>
                                <Text style={styles.eventName}>{event.title}</Text>
                                <Text style={styles.eventTime}>{event.allDay ? 'Целый день' : `${event.startTime} - ${event.endTime}`}</Text>
                            </View>
                        ))}
                    </View>
                ) : null}
                <Pressable style={styles.addButton} onPress={() => router.push(`/sitter/dayEventsBooking?date=${urlDate}`)}>
                    <Text style={styles.addText}>Добавить событие</Text>
                    <PlusIcon width={30} height={30} />
                </Pressable>
            </View>
        </BottomSheet>
    )
}

const styles = StyleSheet.create({
    sheet: {
        backgroundColor: '#FFFFFF',
        padding: 24,
        paddingBottom: 40,
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 32,
    },
    title: {
        fontSize: 24,
        fontFamily: Fonts.sansBold,
        color: Colors.textPrimary,
    },
    eventsList: {
        marginBottom: 24,
        gap: 17,
    },
    eventRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    eventName: {
        fontSize: 20,
        fontFamily: Fonts.sans,
        color: Colors.textPrimary,
    },
    eventTime: {
        fontSize: 15,
        fontFamily: Fonts.sans,
        color: Colors.textPrimary,
    },
    addButton: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    addText: {
        fontSize: 20,
        fontFamily: Fonts.sansBold,
        color: Colors.textPrimary,
    }
})