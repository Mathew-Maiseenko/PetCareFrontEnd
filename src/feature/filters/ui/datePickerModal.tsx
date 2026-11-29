import { View, Text, StyleSheet, Modal, Pressable, FlatList } from 'react-native'
import { Colors, Fonts } from '@/shared/styles'
import { StyledButton } from '@/shared/ui/Button'
import CloseIcon from '@/shared/ui/Icons/Close'
import { useState } from 'react'

const DAYS: string[] = []
for (let i = 1; i <= 31; i++) {
    let day = String(i)
    if (i < 10) {
        day = '0' + day
    }
    DAYS.push(day)
}

const MONTHS: string[] = []
for (let i = 1; i <= 12; i++) {
    let month = String(i)
    if (i < 10) {
        month = '0' + month
    }
    MONTHS.push(month)
}

const YEARS: string[] = []
for (let i = 2026; i <= 2033; i++) {
    YEARS.push(String(i))
}
const ITEM_HEIGHT = 50

type Props = {
    visible: boolean
    title: string
    onClose: () => void
    onConfirm: (date: string) => void
}

export function DatePickerModal({ visible, title, onClose, onConfirm }: Props) {
    const [day, setDay] = useState('01')
    const [month, setMonth] = useState('12')
    const [year, setYear] = useState('2026')

    const handleScroll = (event: any, type: 'day' | 'month' | 'year') => {
        const offsetY = event.nativeEvent.contentOffset.y
        const index = Math.round(offsetY / ITEM_HEIGHT)
        if (type === 'day' && DAYS[index]) {
            setDay(DAYS[index])
        }
        if (type === 'month' && MONTHS[index]) {
            setMonth(MONTHS[index])
        }
        if (type === 'year' && YEARS[index]) {
            setYear(YEARS[index])
        }
    }

    const renderWheel = (data: string[], selectedValue: string, type: 'day' | 'month' | 'year') => (
        <FlatList
            data={data}
            keyExtractor={(item) => item}
            showsVerticalScrollIndicator={false}
            snapToInterval={ITEM_HEIGHT}
            onScroll={(e) => handleScroll(e, type)}
            scrollEventThrottle={16}
            contentContainerStyle={{ paddingVertical: (160 - ITEM_HEIGHT) / 2 }}
            renderItem={({ item }) => (
                <View style={styles.item}>
                    <Text style={[styles.text, selectedValue === item && styles.textActive]}>
                        {item}
                    </Text>
                </View>
            )}
        />
    )

    return (
        <Modal visible={visible} animationType="fade" transparent={true} onRequestClose={onClose}>
            <View style={styles.overlay}>
                <Pressable style={styles.background} onPress={onClose} />
                <View style={styles.modalContent}>
                    <View style={styles.header}>
                        <Text style={styles.title}>{title}</Text>
                        <Pressable onPress={onClose}>
                            <CloseIcon width={24} height={24} color={Colors.placeholder} />
                        </Pressable>
                    </View>
                    
                    <View style={styles.wheelsWrapper}>
                        <View style={styles.selectionIndicator} pointerEvents="none" />
                        <View style={styles.wheelsContainer}>
                            <View style={{ flex: 1 }}>{renderWheel(DAYS, day, 'day')}</View>
                            <Text style={styles.separator}>.</Text>
                            <View style={{ flex: 1 }}>{renderWheel(MONTHS, month, 'month')}</View>
                            <Text style={styles.separator}>.</Text>
                            <View style={{ flex: 1.5 }}>{renderWheel(YEARS, year, 'year')}</View>
                        </View>
                    </View>

                    <View style={styles.footer}>
                        <StyledButton 
                            full 
                            onPress={() => onConfirm(`${day}.${month}.${year}`)}>
                            Сохранить
                        </StyledButton>
                    </View>
                </View>
            </View>
        </Modal>
    )
}

const styles = StyleSheet.create({
    overlay: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: 'rgba(0,0,0,0.5)',
    },
    background: {
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
    },
    modalContent: {
        width: '90%',
        backgroundColor: '#FFFFFF',
        borderRadius: 15,
        padding: 24,
        alignItems: 'center',
    },
    header: {
        width: '100%',
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 20,
    },
    title: {
        fontSize: 24,
        fontFamily: Fonts.sansBold,
        color: Colors.textPrimary,
    },
    wheelsWrapper: {
        height: 160,
        marginBottom: 20,
        justifyContent: 'center',
        alignItems: 'center',
        width: '100%',
    },
    selectionIndicator: {
        position: 'absolute',
        top: (160 - ITEM_HEIGHT) / 2,
        left: '1%', 
        right: '1%',
        height: ITEM_HEIGHT,
        backgroundColor: '#F2F2F2',
        borderRadius: 8,
    },
    wheelsContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        width: '100%',
    },
    item: {
        height: ITEM_HEIGHT,
        justifyContent: 'center',
        alignItems: 'center',
    },
    text: {
        fontSize: 24,
        fontFamily: Fonts.sans,
        color: '#C4C4C4',
    },
    textActive: {
        color: Colors.textPrimary
    },
    separator: {
        fontSize: 24,
        fontFamily: Fonts.sans,
        color: Colors.textPrimary,
        width: 15,
        textAlign: 'center',
        marginBottom: 4, 
    },
    footer: {
        width: '100%',
    }
})