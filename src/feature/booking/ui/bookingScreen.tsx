import { View, Text, StyleSheet, Pressable, TextInput, ActivityIndicator } from 'react-native'
import { router, useLocalSearchParams } from 'expo-router'
import { Colors, Fonts } from '@/shared/styles'
import BackArrowIcon from '@/shared/ui/Icons/BackButton'
import { BookingForm } from './bookingForm'

export function BookingScreen() {
    const { date, masterId } = useLocalSearchParams()
    return (
        <View style={styles.container}>
            <View style={styles.header}>
                <Pressable onPress={() => router.back()}>
                    <BackArrowIcon />
                </Pressable>
                <Text style={styles.headerTitle}>Забронировать</Text>
                <View style={{ width: 24 }} />
            </View>
            <TextInput style={styles.input} value={date ? String(date) : 'Не выбрана дата'} editable={false} />
            <BookingForm
                date={date as string}
                masterId={masterId as string} />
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