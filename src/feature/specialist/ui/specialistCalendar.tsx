import { View, StyleSheet } from 'react-native'
import { Calendar, LocaleConfig } from 'react-native-calendars'

type Props = {
    currentMonth?: string
    hideHeader?: boolean
    onDayPress?: (dateString: string) => void
    selectedDate?: string | null
    busyDates?: string[]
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

LocaleConfig.locales['ru'] = {
    monthNames: ['Январь', 'Февраль', 'Март', 'Апрель', 'Май', 'Июнь', 'Июль', 'Август', 'Сентябрь', 'Октябрь', 'Ноябрь', 'Декабрь'],
    monthNamesShort: ['Янв.', 'Фев.', 'Март', 'Апр.', 'Май', 'Июнь', 'Июль', 'Авг.', 'Сент.', 'Окт.', 'Нояб.', 'Дек.'],
    dayNames: ['Воскресенье', 'Понедельник', 'Вторник', 'Среда', 'Четверг', 'Пятница', 'Суббота'],
    dayNamesShort: ['Вс', 'Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб'],
    today: 'Сегодня',
};
LocaleConfig.defaultLocale = 'ru';
export function SpecialistCalendar({ currentMonth, hideHeader = false, onDayPress, selectedDate = null, busyDates = [] }: Props) {
    const now = new Date();
    const defaultMonth = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-01`;
    const monthToShow = currentMonth || defaultMonth;
    const todayStr = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;
    const markedDates: MarkedDates = {}
    const [year, month] = monthToShow.split('-').map(Number);
    const daysInMonth = new Date(year, month, 0).getDate();
    for (let i = 1; i <= daysInMonth; i++) {
        const dayStr = `${year}-${String(month).padStart(2, '0')}-${String(i).padStart(2, '0')}`;
        if (dayStr < todayStr) {
            markedDates[dayStr] = {
                disabled: true,
                disabledTextColor: '#C4C4C4'
            }
        }
    }
    busyDates.forEach(date => {
        if (date < todayStr) {
            return;
        }
        markedDates[date] = {
            selected: true,
            selectedColor: 'transparent',
            selectedTextColor: '#C4C4C4'
        }
    })

    if (selectedDate) {
        markedDates[selectedDate] = {
            selected: true,
            selectedColor: '#FEBC46',
            selectedTextColor: '#000'
        }
    }
    return (
        <View style={styles.container}>
            <Calendar
                current={monthToShow}
                firstDay={1}
                hideArrows={true}
                hideExtraDays={true}
                enableSwipeMonths={false}
                markedDates={markedDates}
                renderHeader={() => null}
                onDayPress={(day) => {
                    if (busyDates.includes(day.dateString) || day.dateString < todayStr) {
                        return;
                    }
                    if (onDayPress) {
                        onDayPress(day.dateString)
                    }
                }}
                theme={{
                    textSectionTitleColor: '#8D8B8B',
                    dayTextColor: '#000',
                    textDisabledColor: '#C4C4C4',
                    selectedDayTextColor: '#000',
                    todayTextColor: '#000',
                    textDayFontSize: 18,
                    textDayHeaderFontSize: 16,
                    textDayFontFamily: 'Nunito_500Medium',
                    textDayHeaderFontFamily: 'Nunito_500Medium',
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
                    'stylesheet.calendar.header': hideHeader ? {
                        header: {
                            display: 'none'
                        },
                        week: {
                            display: 'none'
                        },
                        dayHeader: {
                            display: 'none'
                        },
                    } : {
                        header: {
                            flexDirection: 'row',
                            justifyContent: 'space-between',
                            paddingLeft: 0,
                            paddingRight: 0,
                            marginTop: 0,
                            alignItems: 'center',
                        },
                        week: {
                            marginTop: 7,
                            marginBottom: 10,
                            flexDirection: 'row',
                            justifyContent: 'space-around',
                            paddingLeft: 0,
                            paddingRight: 0,
                        },
                        dayHeader: {
                            width: 24,
                            textAlign: 'center',
                            fontSize: 16,
                            color: '#8D8B8B',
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
                            color: '#000',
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