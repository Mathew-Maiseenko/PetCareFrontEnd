import { View, Text, StyleSheet, TextInput, Pressable, ScrollView } from 'react-native'
import { CitiesPickerSheet } from '@/feature/profile/ui/profile-setup/cities-picker-sheet'
import { router, useLocalSearchParams } from 'expo-router'
import { Colors, Fonts } from '@/shared/styles'
import CloseIcon from '@/shared/ui/Icons/CloseInInput'
import { StyledButton } from '@/shared/ui/Button'
import { StyledToggle } from '@/shared/ui/Toggle'
import Checkbox from '@/shared/ui/Checkbox'
import { useState } from 'react'
import { DatePickerModal } from './datePickerModal'
import BackArrowIcon from '@/shared/ui/Icons/BackButton'

const CITIES = ['Минск', 'Брест', 'Пинск', 'Могилев', 'Гомель', 'Витебск', 'Гродно'];
export function FiltersScreen() {
    const { q, role, priceFrom, priceTo, experienceFrom, experienceTo, education, date, contract, sort, city } = useLocalSearchParams()
    const [isSitter, setIsSitter] = useState(role === 'pet_nurse')
    const [isHotel, setIsHotel] = useState(role === 'pet_hotel')
    const [hasEducation, setHasEducation] = useState(education === 'true')
    const [selectedDate, setSelectedDate] = useState<string | null>(date as string || null)
    const [isDatePickerVisible, setIsDatePickerVisible] = useState(false)
    const [priceFromInput, setPriceFromInput] = useState(priceFrom as string || '')
    const [priceToInput, setPriceToInput] = useState(priceTo as string || '')
    const [expFromInput, setExpFromInput] = useState(experienceFrom as string || '')
    const [expToInput, setExpToInput] = useState(experienceTo as string || '')
    const [selectedCities, setSelectedCities] = useState<string[]>(() => {
        if (city) {
            const cityParam = city as string;
            return cityParam.split(',');
        }
        return [];
    });
    const [isCityPickerVisible, setIsCityPickerVisible] = useState(false)
    const hasActiveFilters = role !== undefined || priceFrom !== undefined || priceTo !== undefined || experienceFrom !== undefined || experienceTo !== undefined || 
        education === 'true' || date !== undefined || contract === 'true';
    const handleApply = () => {
        const params = new URLSearchParams()
        
        if (q) {
            params.append('q', q as string)
        }
        if (contract === 'true') {
            params.append('contract', 'true')
        }
        if (sort) {
            params.append('sort', sort as string)
        }
        let selectedRole = ''
        if (isSitter) {
            selectedRole = 'pet_nurse'
        }
        if (isHotel) {
            selectedRole = 'pet_hotel'
        }
        if (selectedRole) {
            params.append('role', selectedRole)
        }
        if (priceFromInput) {
            params.append('priceFrom', priceFromInput)
        }
        if (priceToInput) {
            params.append('priceTo', priceToInput)
        }
        if (expFromInput) {
            params.append('experienceFrom', expFromInput)
        }
        if (expToInput) {
            params.append('experienceTo', expToInput)
        }
        if (hasEducation) {
            params.append('education', 'true')
        }
        if (selectedDate) {
            const [day, month, year] = selectedDate.split('.')
            const isoDate = `${year}-${month}-${day}`
            params.append('date', isoDate)
        }
        if (selectedCities.length > 0) {
            params.append('city', selectedCities.join(','))
        }

        if (selectedDate) {
            const [day, month, year] = selectedDate.split('.')
            params.append('date', `${year}-${month}-${day}`)
        }
        router.push(`/pet-owner/search?${params.toString()}`)
    }

    const handleReset = () => {
        const params = new URLSearchParams()
        if (q) {
            params.append('q', q as string)
        }
        router.push(`/pet-owner/search?${params.toString()}`)
    }
    return (
        <View style={styles.container}>
            <View style={styles.header}>
                <Pressable onPress={() => router.back()} style={styles.headerButton}>
                    <BackArrowIcon />
                </Pressable>
                <Text style={styles.headerTitle}>Фильтры</Text>
                {hasActiveFilters ? (
                    <Pressable onPress={handleReset} style={styles.headerButton}>
                        <Text style={styles.resetText}>Сбросить</Text>
                        </Pressable>
                        ) : (
                            <View style={styles.headerButton} />
                )}
            </View>

            <ScrollView showsVerticalScrollIndicator={false}>
                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>Цена, бел. руб.</Text>
                    <View style={styles.row}>
                        <View style={styles.inputBlock}>
                            <Text style={styles.label}>от</Text>
                            <TextInput style={styles.input} placeholder="0" keyboardType="numeric" value={priceFromInput} onChangeText={setPriceFromInput}/>
                        </View>
                        <View style={styles.inputBlock}>
                            <Text style={styles.label}>до</Text>
                            <TextInput style={styles.input} placeholder="99 999" keyboardType="numeric" value={priceToInput} onChangeText={setPriceToInput} />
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
                            <TextInput style={styles.input} placeholder="1" keyboardType="numeric" value={expFromInput} onChangeText={setExpFromInput}/>
                        </View>
                        <View style={styles.inputBlock}>
                            <Text style={styles.label}>до</Text>
                            <TextInput style={styles.input} placeholder="5" keyboardType="numeric" value={expToInput} onChangeText={setExpToInput}/>
                        </View>
                    </View>
                </View>

                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>Города</Text>
                    <View style={styles.row}>
                        <View style={styles.inputBlock}>
                            <Pressable style={styles.input} onPress={() => setIsCityPickerVisible(true)}>
                                <Text style={[styles.inputText, selectedCities.length === 0 && styles.placeholderText]}>
                                    {selectedCities.length > 0 ? selectedCities.join(', ') : 'Выберите города'}
                                </Text>
                            </Pressable>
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
                <StyledButton full onPress={handleApply}>
                    Применить
                </StyledButton>
            </View>
            <DatePickerModal visible={isDatePickerVisible} onClose={() => setIsDatePickerVisible(false)} onConfirm={(date) => {
                setSelectedDate(date) 
                setIsDatePickerVisible(false)
            }}
            title="Нужная дата"/>
            <CitiesPickerSheet visible={isCityPickerVisible} selectedCities={selectedCities} onClose={() => setIsCityPickerVisible(false)}
            onConfirm={(cities) => {
                setSelectedCities(cities);
                setIsCityPickerVisible(false);
            }}
            />
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: Colors.backgroundPrimary,
        paddingHorizontal: 24,
        paddingTop: 58,
        paddingBottom: 20,
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginBottom: 40,
    },
    headerButton: {
        zIndex: 2,
    },
    headerTitle: {
        fontSize: 24,
        color: Colors.textPrimary,
        fontFamily: Fonts.sansBold,
        position: 'absolute',
        left: 0,
        right: 0,
        textAlign: 'center',
        zIndex: 1,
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
    resetText: {
        fontSize: 15,
        color: Colors.textSecondary, 
        fontFamily: Fonts.sans,
    },
        cityTag: {
        paddingHorizontal: 16,
        paddingVertical: 8,
        borderRadius: 10,
        backgroundColor: '#F2F2F2',
        marginRight: 8,
    },
    cityTagActive: {
        backgroundColor: Colors.buttonPrimary,
    },
    cityTagText: {
        fontSize: 14,
        fontFamily: Fonts.sans,
        color: Colors.textPrimary,
    },
    cityTagTextActive: {
        color: Colors.textPrimary,
    },
})