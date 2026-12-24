import { View, Text, Image, StyleSheet, ScrollView, ActivityIndicator, Pressable } from 'react-native'
import { Colors, Fonts } from '@/shared/styles'
import { useState, useEffect } from 'react'
import { fetchOrders, OrderDto } from '../api/service-orders'
import { resolveApiMediaUrl } from '@/shared/api/resolve-media-url'
import { router } from 'expo-router'

const DEFAULT_AVATAR = require('@/assets/images/default_avatar.png');

export function OrderPage() {
    const [orders, setOrders] = useState<OrderDto[]>([])
    const [loading, setLoading] = useState(true)
    const loadOrders = () => {
        fetchOrders()
            .then(data => {
                setOrders(data)
                setLoading(false)
            })
            .catch(err => {
                console.error('Ошибка загрузки заказов', err)
                setLoading(false)
            })
    }

    useEffect(() => {
        loadOrders()
    }, [])

    if (loading) {
        return <ActivityIndicator style={{ marginTop: 20 }} />
    }

    if (orders.length === 0) {
        return <Text style={styles.emptyText}>Нет заказов</Text>
    }

    const upcomingOrders: OrderDto[] = []
    const pastOrders: OrderDto[] = []
    for (let i = 0; i < orders.length; i++) {
        const order = orders[i]
        if (order.status === 'ACCEPTED') {
            upcomingOrders.push(order)
        }
        if (order.status === 'REJECTED' || order.status === 'COMPLETED') {
            pastOrders.push(order)
        }
    }
    return (
        <View style={styles.container}>
            <Text style={styles.title}>Заказы</Text>
            <ScrollView showsVerticalScrollIndicator={false}>
                <Text style={styles.subtitle}>Предстоящие</Text>
                {upcomingOrders.length === 0 ? (
                    <Text style={styles.emptyText}>Нет новых заказов</Text>
                ) : (
                    upcomingOrders.map((order) => {
                        let avatarSource = DEFAULT_AVATAR;
                        if (order.clientAvatar) {
                            avatarSource = { uri: resolveApiMediaUrl(order.clientAvatar) || '' };
                        }
                        return (
                            <Pressable key={order.id} style={styles.row} onPress={() => router.push(`/sitter/notifications/petowner?clientId=${order.clientId}`)}>
                                <Image
                                    source={avatarSource}
                                    style={styles.avatar} />
                                <View style={styles.info}>
                                    <Text style={styles.name}>{order.clientName}</Text>
                                    <Text style={styles.date}>{order.date}</Text>
                                    <Text style={styles.time}>{order.allDay ? 'Целый день' : `${order.startTime} - ${order.endTime}`}</Text>
                                </View>
                                <View style={styles.statusBadge}>
                                    <Text style={styles.statusText}>{order.status === 'ACCEPTED' ? 'Принято' : 'Отказано'}</Text>
                                </View>
                            </Pressable>
                        )
                    }))}

                <Text style={[styles.subtitle, { marginTop: 12 }]}>Прошедшие и отклоненные</Text>
                {pastOrders.length === 0 ? (
                    <Text style={styles.emptyText}>Нет прошедших заказов</Text>
                ) : (
                    pastOrders.map((order) => {
                        let avatarSource = DEFAULT_AVATAR;
                        if (order.clientAvatar) {
                            avatarSource = { uri: resolveApiMediaUrl(order.clientAvatar) || '' };
                        }
                        return (
                            <Pressable key={order.id} style={styles.row} onPress={() => router.push(`/sitter/notifications/petowner?clientId=${order.clientId}`)}>
                                <Image
                                    source={avatarSource}
                                    style={styles.avatar} />
                                <View style={styles.info}>
                                    <Text style={styles.name}>{order.clientName}</Text>
                                    <Text style={styles.date}>{order.date}</Text>
                                    <Text style={styles.time}>{order.allDay ? 'Целый день' : `${order.startTime} - ${order.endTime}`}</Text>
                                </View>
                                <View style={styles.statusBadge}>
                                    <Text style={styles.statusText}>{order.status === 'REJECTED' ? 'Отказано' : 'Завершено'}</Text>
                                </View>
                            </Pressable>
                        )
                    }))}
            </ScrollView>
        </View>
    )
}


const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: Colors.backgroundPrimary,
        paddingTop: 58
    },
    title: {
        fontSize: 24,
        fontFamily: Fonts.sansBold,
        color: Colors.textPrimary,
        paddingHorizontal: 24,
        marginBottom: 40
    },
    subtitle: {
        fontSize: 20,
        color: Colors.textPrimary,
        fontFamily: Fonts.sansBold,
        paddingHorizontal: 24,
        marginBottom: 23
    },
    row: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 24,
        marginBottom: 20
    },
    avatar: {
        width: 59,
        height: 59,
        borderRadius: 30,
        marginRight: 17,
        backgroundColor: '#eee'
    },
    info: {
        flex: 1
    },
    name: {
        fontSize: 18,
        fontFamily: Fonts.sansBold,
        color: Colors.textPrimary,
        marginBottom: 2
    },
    date: {
        fontSize: 13,
        fontFamily: Fonts.sans,
        color: Colors.placeholder,
        marginBottom: 2
    },
    time: {
        fontSize: 13,
        fontFamily: Fonts.sans,
        color: Colors.placeholder,
    },
    statusBadge: {
        backgroundColor: '#EBEBEB',
        paddingVertical: 8,
        paddingHorizontal: 18,
        borderRadius: 5,
        width: 110,
        alignItems: 'center',
    },
    statusText: {
        fontSize: 14,
        color: Colors.textPrimary,
        fontFamily: Fonts.sansBold,
    },
    emptyText: {
        textAlign: 'center',
        marginTop: 20,
        fontSize: 16,
        fontFamily: Fonts.sans,
        color: Colors.placeholder
    }
})