import { View, StyleSheet } from 'react-native'
import { Calendar } from 'react-native-calendars'

type Props = {
    currentMonth: string
    eventsDates: string[]
    onDayPress?: (date: string) => void
}

type MarkedDate = {
    selected?: boolean
    selectedColor?: string
    selectedTextColor?: string
    disabled?: boolean
    disabledTextColor?: string
}

type MarkedDates = {
    [date: string]: MarkedDate
}

export function CalendarGrid({ currentMonth, eventsDates, onDayPress }: Props) {
    const now = new Date();
    const today = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;
    const [year, month] = currentMonth.split('-').map(Number);
    const markedDates: MarkedDates = {};
    const daysInMonth = new Date(year, month, 0).getDate();
    for (let i = 1; i <= daysInMonth; i++) {
        const dateStr = `${year}-${String(month).padStart(2, '0')}-${String(i).padStart(2, '0')}`;
        if (dateStr < today) {
            markedDates[dateStr] = {
                disabled: true,
                disabledTextColor: '#C4C4C4',
            };
        }

        if (eventsDates.includes(dateStr) && dateStr >= today) {
            markedDates[dateStr] = {
                selected: true,
                selectedColor: '#FEBC46',
                selectedTextColor: '#000000',
            };
        }
    }

    return (
        <View style={styles.container}>
            <Calendar
                current={currentMonth}
                firstDay={1}
                hideArrows={true}
                hideExtraDays={true}
                enableSwipeMonths={false}
                markedDates={markedDates}
                renderHeader={() => null}
                onDayPress={(day) => {
                    if (day.dateString >= today) {
                        if (onDayPress) {
                            onDayPress(day.dateString)
                        }
                    }
                }}
                theme={{
                    textSectionTitleColor: '#8D8B8B',
                    textDisabledColor: '#C4C4C4',
                    textDayFontSize: 18,
                    textDayHeaderFontSize: 16,
                    todayTextColor: '#000000',
                    'stylesheet.calendar.header': {
                        header: {
                            display: 'none'
                        },
                        week: {
                            display: 'none'
                        },
                        dayHeader: {
                            display: 'none'
                        },
                    },

                    'stylesheet.calendar.main': {
                        container: {
                            paddingLeft: 0,
                            paddingRight: 0,
                            backgroundColor: 'transparent',
                        },
                        week: {
                            marginTop: 2,
                            marginBottom: 2,
                            flexDirection: 'row',
                            justifyContent: 'space-between',
                            paddingLeft: 0,
                            paddingRight: 0,
                        }
                    },
                    'stylesheet.day.basic': {
                        base: {
                            width: 32,
                            height: 32,
                            alignItems: 'center',
                            justifyContent: 'center',
                            borderRadius: 16,
                        },
                        text: {
                            marginTop: 4,
                            fontSize: 18,
                        }
                    }
                } as any}
                style={styles.calendar}
            />
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        marginTop: 10,
        marginBottom: 10,
        paddingHorizontal: 10,
    },
    calendar: {
        backgroundColor: 'transparent',
    }
})