import { View, Text, Image, StyleSheet, Pressable, ActivityIndicator } from 'react-native'
import { Colors, Fonts } from '@/shared/styles'
import { useEffect, useState } from 'react'
import { fetchFavorites, removeFromFavorites, FavoriteDto, AddFavoriteRequest } from '../api/service-favorites'
import { resolveApiMediaUrl } from '@/shared/api/resolve-media-url'

const DEFAULT_AVATAR = require('@/assets/images/default_avatar.png');
export function FavoritesList() {
    const [favorites, setFavorites] = useState<FavoriteDto[]>([])
    const [loading, setLoading] = useState(true)
    const loadFavorites = () => {
        fetchFavorites()
            .then(data => {
                setFavorites(data)
                setLoading(false)
            })
            .catch(err => {
                console.error('Ошибка загрузки избранного', err)
                setLoading(false)
            })
    }

    useEffect(() => {
        loadFavorites()
    }, [])

    if (loading) {
        return <ActivityIndicator style={{ marginTop: 20 }} />
    }

    if (favorites.length === 0) {
        return <Text style={styles.emptyText}>Нет избранных</Text>
    }
    const handleRemove = async (masterId: string) => {
        try {
            await removeFromFavorites(masterId);
            loadFavorites();
        }
        catch (err) {
            console.error('Ошибка удаления из избранного', err);
        }
    };
    return (
        <View style={styles.container}>
            {favorites.map((person) => {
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
                                <Text style={styles.role}>{person.role}</Text>
                            </View>
                        </View>
                        <Pressable style={styles.deleteButton} onPress={() => handleRemove(person.id)}>
                            <Text style={styles.deleteText}>Удалить</Text>
                        </Pressable>
                    </View>
                )
            })}
        </View>
    )
}


const styles = StyleSheet.create({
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
    },
    avatar: {
        width: 59,
        height: 59,
        borderRadius: 30,
        marginRight: 13
    },
    info: {
        justifyContent: 'center',
    },
    name: {
        fontSize: 20,
        fontFamily: Fonts.sansBold,
        color: Colors.textPrimary,
        marginBottom: 3,
        fontWeight: 600
    },
    role: {
        fontSize: 15,
        fontFamily: Fonts.sans,
        color: Colors.placeholder,
    },
    deleteButton: {
        backgroundColor: '#EBEBEB',
        paddingVertical: 10,
        paddingHorizontal: 18,
        borderRadius: 5,
    },
    deleteText: {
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