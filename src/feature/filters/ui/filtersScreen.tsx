import { View, Text, StyleSheet, TextInput, Pressable, ScrollView } from 'react-native'
import { router } from 'expo-router'
import { Colors, Fonts } from '@/shared/styles'
import CloseIcon from '@/shared/ui/Icons/CloseInInput'
import { StyledButton } from '@/shared/ui/Button'
import { StyledToggle } from '@/shared/ui/Toggle'
import Checkbox from '@/shared/ui/Checkbox'
import { useState } from 'react'
import { DatePickerModal } from './datePickerModal'

export function FiltersScreen() {
    const [hasEducation, setHasEducation] = useState(false)
    const [isSitter, setIsSitter] = useState(false)
    const [isHotel, setIsHotel] = useState(false)
    const [selectedDate, setSelectedDate] = useState<string | null>(null)
    const [isDatePickerVisible, setIsDatePickerVisible] = useState(false)
    return (
        <View style={styles.container}>
            <View style={styles.header}>
                <Text style={styles.headerTitle}>Фильтры</Text>
                <Pressable onPress={() => router.back()}>
                    <CloseIcon width={20} height={20} color={Colors.placeholder} />
                </Pressable>
            </View>

            <ScrollView showsVerticalScrollIndicator={false}>
                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>Цена, бел. руб.</Text>
                    <View style={styles.row}>
                        <View style={styles.inputBlock}>
                            <Text style={styles.label}>от</Text>
                            <TextInput style={styles.input} placeholder="0" keyboardType="numeric" />
                        </View>
                        <View style={styles.inputBlock}>
                            <Text style={styles.label}>до</Text>
                            <TextInput style={styles.input} placeholder="99 999" keyboardType="numeric" />
                        </View>
                    </View>
                </View>

                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>Нужная дата</Text>
                    <View style={styles.row}>
                        <View style={styles.inputBlock}>
                            <Pressable style={styles.input} onPress={() => setIsDatePickerVisible(true)}>
                                <Text style={[styles.inputText, !selectedDate && styles.placeholderText]}>
                                    {selectedDate || 'дд.мм.гггг'} 
                                </Text>
                            </Pressable>
                        </View>
                    </View>
                </View>

                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>Выберите роль</Text>
                    <View style={styles.checkSection}>
                        <View style={styles.checkboxRow}>
                            <Text style={styles.text}>Зооняня</Text>
                            <Checkbox value={isSitter} onValueChange={setIsSitter} />
                        </View>
                        <View style={[styles.checkboxRow, { marginBottom: 0 }]}>
                            <Text style={styles.text}>Зоогостиница</Text>
                            <Checkbox value={isHotel} onValueChange={setIsHotel} />
                        </View>
                    </View>
                </View>

                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>Опыт, лет</Text>
                    <View style={styles.row}>
                        <View style={styles.inputBlock}>
                            <Text style={styles.label}>от</Text>
                            <TextInput style={styles.input} placeholder="1" keyboardType="numeric" />
                        </View>
                        <View style={styles.inputBlock}>
                            <Text style={styles.label}>до</Text>
                            <TextInput style={styles.input} placeholder="5" keyboardType="numeric" />
                        </View>
                    </View>
                </View>

                <View style={styles.checkboxRow}>
                    <StyledToggle 
                    label="Образование"
                    value={hasEducation} 
                    onValueChange={setHasEducation} 
                    />
                </View>
            </ScrollView>

            <View style={styles.footer}>
                <StyledButton full onPress={() => router.back()}>
                    Применить
                </StyledButton>
            </View>
            <DatePickerModal visible={isDatePickerVisible} onClose={() => setIsDatePickerVisible(false)} onConfirm={(date) => {
                setSelectedDate(date) 
                setIsDatePickerVisible(false)
            }}
            title="Нужная дата"/>
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: Colors.backgroundPrimary,
        paddingHorizontal: 24,
        paddingTop: 58,
        paddingBottom: 40,
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 40,
    },
    headerTitle: {
        fontSize: 24,
        color: Colors.textPrimary,
        fontFamily: Fonts.sansBold
    },
    section: {
        marginBottom: 35,
    },
    sectionTitle: {
        fontSize: 20,
        color: Colors.textPrimary,
        marginBottom: 6,
        fontFamily: Fonts.sansBold
    },
    row: {
        flexDirection: 'row',
        gap: 20,
    },
    inputBlock: {
        flex: 1,
    },
    label: {
        fontSize: 15,
        fontFamily: Fonts.sans,
        color: Colors.placeholder,
        marginBottom: 2,
    },
    input: {
        borderWidth: 1,
        borderColor: Colors.placeholder,
        borderRadius: 11,
        height: 50,
        paddingHorizontal: 12,
        fontSize: 15,
        fontFamily: Fonts.sans,
        color: Colors.textPrimary,
        justifyContent: 'center',
    },
    checkSection: {
        marginTop: 15,
    },
    checkboxRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 12,
    },
    text: {
        fontSize: 18,
        fontFamily: Fonts.sans,
        color: Colors.textPrimary,
    },
    footer: {
        marginTop: 5,
    },
    inputText: {
        fontSize: 15,
        fontFamily: Fonts.sans,
        color: Colors.textPrimary,
    },
    placeholderText: {
        color: Colors.placeholder,
    },
})