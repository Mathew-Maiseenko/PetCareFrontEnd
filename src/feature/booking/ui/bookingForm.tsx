import { View, StyleSheet, Alert, Pressable, Text } from 'react-native'
import { useState } from 'react'
import { Colors, Fonts } from '@/shared/styles'
import { StyledButton } from '@/shared/ui/Button'
import { StyledToggle } from '@/shared/ui/Toggle'
import { TimePickerModal } from './timePickerModal'
import { router } from 'expo-router'
import { createBooking } from '../api/service-booking'

type Props = {
    date: string
    masterId: string
}

export function BookingForm({ date, masterId }: Props) {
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
            await createBooking ({
                masterId: masterId,
                date: isoDate,
                allDay: isAllDay,
                startTime: startTime || undefined,
                endTime: endTime || undefined,
            })
            Alert.alert("Успех", "Заявка отправлена!")
            router.back()
        }
        catch (err: any) {
            Alert.alert("Ошибка", err.message || "Не удалось забронировать")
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