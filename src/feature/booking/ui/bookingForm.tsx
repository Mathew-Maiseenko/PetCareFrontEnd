import { View, StyleSheet, Alert, Pressable, Text } from 'react-native'
import { useState } from 'react'
import { Colors, Fonts } from '@/shared/styles'
import { StyledButton } from '@/shared/ui/Button'
import { StyledToggle } from '@/shared/ui/Toggle'
import { TimePickerModal } from './timePickerModal'
import axios from 'axios'
import { router } from 'expo-router'
import { createBooking } from '../api/service-booking'
import { createEvent, fetchEventsByDate } from '@/feature/calendarPage/api/service-events'

type Props = {
    date: string
    masterId?: string
    title?: string
    isEvent?: boolean
}

export function BookingForm({ date, masterId, title, isEvent = false }: Props) {
    const [isAllDay, setIsAllDay] = useState(false)
    const [activePicker, setActivePicker] = useState<'start' | 'end' | null>(null)
    const [startTime, setStartTime] = useState('')
    const [endTime, setEndTime] = useState('')
    const handleBooking = async () => {
        if (!isAllDay && startTime >= endTime) {
            Alert.alert("Ошибка", "Время окончания должно быть позже времени начала")
            return
        }
        try {
            const [day, month, year] = date.split('.')
            const isoDate = `${year}-${month}-${day}`
            if (isEvent) {
                const existing = await fetchEventsByDate(isoDate)
                const hasConflict = existing.some(ev => {
                    if (ev.allDay || isAllDay) {
                        return true
                    }
                    if (!startTime || !endTime || !ev.startTime || !ev.endTime) {
                        return false
                    }
                    return startTime < ev.endTime && endTime > ev.startTime
                })
                if (hasConflict) {
                    Alert.alert('Ошибка', 'На этот день уже есть событие в это время')
                    return
                }
                await createEvent({
                    date: isoDate,
                    allDay: isAllDay,
                    startTime: startTime || undefined,
                    endTime: endTime || undefined,
                    title: title || 'Без названия',
                })
                Alert.alert("Успех", "Событие создано!")
            }
            else {
                if (!masterId) {
                    Alert.alert("Ошибка", "Не указан мастер для бронирования")
                    return
                }
                await createBooking({
                    masterId: masterId,
                    date: isoDate,
                    allDay: isAllDay,
                    startTime: startTime || undefined,
                    endTime: endTime || undefined,
                })
                Alert.alert("Успех", "Заявка отправлена!")
            }
            router.back()
        }
        catch (err: unknown) {
            if (axios.isAxiosError(err) && err.response?.data?.message) {
                Alert.alert("Ошибка", err.response.data.message)
            }
            else {
                Alert.alert("Ошибка", "Не удалось сохранить")
            }
        }
    }
    return (
        <View style={styles.formContainer}>
            <View style={styles.toggleWrapper}>
                <StyledToggle label="Целый день" value={isAllDay} onValueChange={setIsAllDay}
                />
            </View>
            {!isAllDay && (
                <View style={styles.timeInputs}>
                    <Pressable style={styles.input} onPress={() => setActivePicker('start')}>
                        <Text style={[styles.inputText, !startTime && styles.placeholder]}>
                            {startTime || 'Начало'}
                        </Text>
                    </Pressable>
                    <Pressable style={styles.input} onPress={() => setActivePicker('end')}>
                        <Text style={[styles.inputText, !endTime && styles.placeholder]}>
                            {endTime || 'Конец'}
                        </Text>
                    </Pressable>
                </View>
            )}
            <View style={styles.footer}>
                <StyledButton full onPress={handleBooking}>
                    Забронировать
                </StyledButton>
            </View>
            <TimePickerModal
                visible={activePicker !== null}
                title={activePicker === 'start' ? 'Время начала' : 'Время конца'}
                initialTime={activePicker === 'start' ? startTime : endTime}
                onClose={() => setActivePicker(null)}
                onConfirm={(time) => {
                    if (activePicker === 'start') {
                        setStartTime(time)
                    }
                    else {
                        setEndTime(time)
                    }
                    setActivePicker(null)
                }}
            />
        </View>
    )
}

const styles = StyleSheet.create({
    formContainer: {
        flex: 1
    },
    toggleWrapper: {
        marginBottom: 16,
        fontFamily: Fonts.sans
    },
    timeInputs: {
        gap: 16
    },
    input: {
        borderWidth: 1,
        borderColor: '#D9D9D9',
        borderRadius: 11,
        height: 50,
        paddingHorizontal: 16,
        justifyContent: 'center',
    },
    inputText: {
        fontSize: 16,
        fontFamily: Fonts.sans,
        color: Colors.textPrimary,
    },
    placeholder: {
        color: '#A4A4A4',
    },
    footer: {
        marginTop: 'auto',
        paddingBottom: 32
    },
})