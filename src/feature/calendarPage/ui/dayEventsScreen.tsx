import { View, Text, StyleSheet, Pressable, TextInput } from 'react-native'
import { router, useLocalSearchParams } from 'expo-router'
import { Colors, Fonts } from '@/shared/styles'
import BackArrowIcon from '@/shared/ui/Icons/BackButton'
import { BookingForm } from '@/feature/booking/ui/bookingForm'
import { useState } from 'react'

export function DayEventsScreen() {
    const { date } = useLocalSearchParams()
    const [title, setTitle] = useState('')
    return (
        <View style={styles.container}>
            <View style={styles.header}>
                <Pressable onPress={() => router.back()}>
                    <BackArrowIcon />
                </Pressable>
                <Text style={styles.headerTitle}>Новое событие</Text>
                <View style={{ width: 24 }}></View>
            </View>
            <TextInput style={styles.input} value={title} onChangeText={setTitle} placeholder="Введите заголовок" />
            <BookingForm
                date={date as string}
                title={title}
                isEvent={true} />
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: Colors.backgroundPrimary,
        paddingTop: 58,
        paddingHorizontal: 24,
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 60,
    },
    headerTitle: {
        fontSize: 24,
        fontFamily: Fonts.sansBold,
        color: Colors.textPrimary,
    },
    input: {
        borderWidth: 1,
        borderColor: '#D9D9D9',
        borderRadius: 11,
        height: 50,
        paddingHorizontal: 16,
        fontSize: 16,
        fontFamily: Fonts.sans,
        color: Colors.textPrimary,
        marginBottom: 16,
    },
})