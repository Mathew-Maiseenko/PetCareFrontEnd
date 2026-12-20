import { View, Text, StyleSheet, Modal, Pressable, Share } from 'react-native'
import { Colors, Fonts } from '@/shared/styles'
import ShareIcon from '@/shared/ui/Icons/Share'
import BlockIcon from '@/shared/ui/Icons/Block'

type Props = {
    visible: boolean
    onClose: () => void
    onBlock?: () => void
    isBlocked?: boolean
    masterName?: string
    masterId?: string
}

export default function SpecialistMenuSheet({ visible, onClose, onBlock, isBlocked = false, masterName, masterId }: Props) {
    const handleShare = async () => {
        onClose()
        try {
            await Share.share({
                message: `Посмотрите профиль ${masterName || 'специалиста'} в Pet Care: https://petcare.example.com/specialist/${masterId}`
            })
        }
        catch (err) {
            console.error('Ошибка шаринга', err)
        }
    }

    return (
        <Modal visible={visible} animationType="fade" transparent={true} onRequestClose={onClose}>
            <Pressable style={styles.overlay} onPress={onClose}>
                <View style={styles.menuContainer}>
                    <Pressable style={styles.row} onPress={handleShare}>
                        <ShareIcon color={Colors.textPrimary}/>
                        <Text style={styles.text}>Поделиться профилем</Text>
                    </Pressable>
                    <Pressable style={styles.row} onPress={() => { onClose(); onBlock?.(); }}>
                        <BlockIcon color={Colors.textPrimary} />
                        <Text style={styles.text}>
                            {isBlocked ? 'Разблокировать' : 'Заблокировать'}
                        </Text>
                    </Pressable>
                </View>
            </Pressable>
        </Modal>
    )
}

const styles = StyleSheet.create({
    overlay: {
        flex: 1,
        backgroundColor: 'transparent',
    },
    menuContainer: {
        position: 'absolute',
        top: 26,
        right: 24,
        backgroundColor: '#FFFFFF',
        borderRadius: 10,
        padding: 8,
        width: 250,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.1,
        elevation: 7,
    },
    row: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: 13,
        paddingHorizontal: 16,
        gap: 16,
    },
    text: {
        fontSize: 16,
        fontFamily: Fonts.sans,
        color: Colors.textPrimary,
    }
})