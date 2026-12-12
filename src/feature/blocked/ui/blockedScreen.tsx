import { View, Text, Image, StyleSheet, Pressable, ScrollView, ActivityIndicator } from 'react-native'
import { router } from 'expo-router'
import { Colors, Fonts } from '@/shared/styles'
import BackArrowIcon from '@/shared/ui/Icons/BackButton'
import { useEffect, useState } from 'react'
import { fetchBlocked, unblockUser, BlockedDto } from '../api/service-blocked'
import { resolveApiMediaUrl } from '@/shared/api/resolve-media-url'

const getRoleName = (role: string) => {
    if (role === 'pet_nurse') {
		return 'Зооняня';
	}
    if (role === 'pet_hotel') {
		return 'Зоогостиница';
	}
    return role;
};
const DEFAULT_AVATAR = require('@/assets/images/default_avatar.png');

export function BlockedScreen() {
    const [blocked, setBlocked] = useState<BlockedDto[]>([])
    const [loading, setLoading] = useState(true)

    const loadBlocked = () => {
        fetchBlocked()
            .then(data => {
                setBlocked(data)
                setLoading(false)
            })
            .catch(err => {
                console.error('Ошибка загрузки заблокированных', err)
                setLoading(false)
            })
    }

    useEffect(() => {
        loadBlocked()
    }, [])

    const handleUnblock = async (blockedId: string) => {
        try {
            await unblockUser(blockedId);
            loadBlocked();
        } 
        catch (err) {
            console.error('Ошибка разблокировки', err);
        }
    }

    if (loading) {
        return <ActivityIndicator style={{ flex: 1, justifyContent: 'center' }} />
    }

    return (
        <View style={styles.screen}>
            <View style={styles.header}>
                <Pressable onPress={() => router.back()}>
                    <BackArrowIcon/>
                </Pressable>
                <Text style={styles.headerTitle}>Заблокированные</Text>
                <View style={{ width: 24 }} />
            </View>

            <ScrollView showsVerticalScrollIndicator={false}>
                <View style={styles.container}>
                    {blocked.length === 0 ? (
                        <Text style={styles.emptyText}>
                            Нет заблокированных
                        </Text>
                    ) : (
                        blocked.map((person) => {
                            let avatarSource = DEFAULT_AVATAR;
                            if (person.avatar) {
                                avatarSource = { uri: resolveApiMediaUrl(person.avatar) || '' };
                            }
                            return (
                                <View key={person.id} style={styles.personRow}>
                                    <View style={styles.leftSide}>
                                        <Image source={avatarSource} style={styles.avatar} />
                                        <View style={styles.info}>
                                            <Text style={styles.name}>{person.name}</Text>
                                            <Text style={styles.role}>{getRoleName(person.role)}</Text>
                                        </View>
                                    </View>
                                    <Pressable style={styles.unblockButton} onPress={() => handleUnblock(person.id)}>
                                        <Text style={styles.unblockText}>Разблокировать</Text>
                                    </Pressable>
                                </View>
                            )
                        })
                    )}
                </View>
            </ScrollView>
        </View>
    )
}

const styles = StyleSheet.create({
    screen: {
        flex: 1,
        backgroundColor: Colors.backgroundPrimary,
        paddingTop: 58,
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: 24,
        marginBottom: 32,
    },
    headerTitle: {
        fontSize: 24,
        fontFamily: Fonts.sansBold,
        color: Colors.textPrimary,
    },
    container: {
        backgroundColor: Colors.backgroundPrimary,
    },
    personRow: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: 24,
        marginBottom: 21,
    },
    leftSide: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    avatar: {
        width: 59,
        height: 59,
        borderRadius: 30,
        marginRight: 13,
        backgroundColor: '#eee',
    },
    info: {
        justifyContent: 'center',
    },
    name: {
        fontSize: 20,
        fontFamily: Fonts.sansBold,
        color: Colors.textPrimary,
        marginBottom: 3,
    },
    role: {
        fontSize: 15,
        fontFamily: Fonts.sans,
        color: Colors.placeholder,
    },
    unblockButton: {
        backgroundColor: '#EBEBEB',
		paddingVertical: 10,
		paddingHorizontal: 10,
		borderRadius: 5,
    },
    unblockText: {
        fontSize: 14,
        fontFamily: Fonts.sansBold,
		color: Colors.textPrimary
    },
	emptyText: {
        textAlign: 'center',
        marginTop: 20,
        fontSize: 16,
        fontFamily: Fonts.sans,
        color: Colors.placeholder
    }
})