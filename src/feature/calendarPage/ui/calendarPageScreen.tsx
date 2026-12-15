import { View, Text, StyleSheet, Pressable, ScrollView, ActivityIndicator } from 'react-native'
import { Colors, Fonts } from '@/shared/styles'
import { CalendarGrid } from './calendarGrid'
import { useState, useEffect } from 'react'
import { DayEventsSheet } from './dayEventsSheet'
import { fetchBusyDays } from '../api/service-calendar'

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

export function CalendarPageScreen() {
    const [headerHeight, setHeaderHeight] = useState(0)
    const [selectedDate, setSelectedDate] = useState<string | null>(null)
    const [busyDates, setBusyDates] = useState<string[]>([])
    const [months, setMonths] = useState<Date[]>([])
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        const { from, to, months: m } = getDateRange();
        setMonths(m);
        fetchBusyDays(from, to)
            .then(data => {
                setBusyDates(data.map(item => item.date));
                setLoading(false);
            })
            .catch(err => {
                console.error('Ошибка загрузки занятых дней', err);
                setLoading(false);
            });
    }, []);

    if (loading) {
        return <ActivityIndicator style={{ marginTop: 20 }} />
    }

    return (
        <View style={styles.container}>
            <View style={styles.mainHeader} onLayout={(event) => setHeaderHeight(event.nativeEvent.layout.height)}>
                <View style={styles.titleRow}>
                    <Text style={styles.title}>Календарь</Text>
                </View>
                <View style={styles.weekDaysRow}>
                    {['Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб', 'Вс'].map(day => (
                        <Text key={day} style={styles.weekDayText}>{day}</Text>
                    ))}
                </View>
            </View>
            <ScrollView
                showsVerticalScrollIndicator={false}
                contentContainerStyle={[styles.scrollContent, { paddingTop: headerHeight - 10 }]}>
                {months.map((date, index) => {
                    const year = date.getFullYear();
                    const month = date.getMonth();
                    const monthTitle = date.toLocaleString('ru-RU', { month: 'long' });
                    const capitalized = monthTitle.charAt(0).toUpperCase() + monthTitle.slice(1);
                    const isoMonth = `${year}-${String(month + 1).padStart(2, '0')}-01`;

                    return (
                        <View key={index} style={styles.monthCard}>
                            <Text style={styles.monthTitle}>{capitalized}</Text>
                            <CalendarGrid
                                currentMonth={isoMonth}
                                eventsDates={busyDates}
                                onDayPress={(date) => setSelectedDate(date)}
                            />
                        </View>
                    );
                })}
            </ScrollView>
            <DayEventsSheet
                visible={selectedDate !== null}
                onClose={() => setSelectedDate(null)}
                date={selectedDate}
            />
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#F2F2F2',
    },
    mainHeader: {
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 10,
        backgroundColor: Colors.backgroundPrimary,
        paddingHorizontal: 24,
        paddingTop: 58,
        paddingBottom: 16,
        borderBottomLeftRadius: 16,
        borderBottomRightRadius: 16,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 8,
        elevation: 3,
    },
    titleRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 20,
    },
    title: {
        fontSize: 24,
        fontFamily: Fonts.sansBold,
        color: Colors.textPrimary
    },
    weekDaysRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    weekDayText: {
        width: 24,
        textAlign: 'center',
        fontSize: 16,
        fontFamily: Fonts.sans,
        color: Colors.placeholder,
    },
    scrollContent: {
        paddingBottom: 5
    },
    monthCard: {
        backgroundColor: Colors.backgroundPrimary,
        borderRadius: 16,
        paddingTop: 16,
        paddingBottom: 8,
        marginTop: 10
    },
    monthTitle: {
        fontSize: 20,
        fontFamily: Fonts.sansBold,
        color: Colors.textPrimary,
        marginBottom: 7,
        paddingHorizontal: 24
    }
})