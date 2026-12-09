import { View, Text, Image, StyleSheet, Pressable, ActivityIndicator } from 'react-native'
import { Colors, Fonts } from '@/shared/styles'
import { router } from 'expo-router'
import { useEffect, useState } from 'react'
import { fetchRecommendedMasters, MasterDto } from '../api/service-masters'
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

export default function SitterList() {
	const [masters, setMasters] = useState<MasterDto[]>([])
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        fetchRecommendedMasters()
            .then(data => {
                setMasters(data)
                setLoading(false)
            })
            .catch(err => {
                console.error('Ошибка загрузки мастеров', err)
                setLoading(false)
            })
    }, [])

    if (loading) {
        return <ActivityIndicator style={{ marginTop: 36 }} />
    }

    if (masters.length === 0) {
        return null
    }
	return (
		<View style={styles.container}>
			<Text style={styles.title}>Для вас</Text>
			
			{masters.map((person) => {
				let avatarSource = DEFAULT_AVATAR;
				if (person.avatar) {
					avatarSource = { uri: resolveApiMediaUrl(person.avatar) || undefined };
				}
				return (
					<Pressable key={person.id} style={styles.personRow} onPress={() => router.push(`/pet-owner/specialist?id=${person.id}`)}>
						<Image source={avatarSource} style={styles.avatar} />
						<View style={styles.personInfo}>
							<Text style={styles.personName}>{person.name}</Text>
							<Text style={styles.personRole}>{getRoleName(person.role)}</Text>
						</View>
					</Pressable>
				);
			})}
		</View>
	)
}


const styles = StyleSheet.create({
	container: {
		marginTop: 36,
		paddingHorizontal: 24,
	},
	title: {
		fontSize: 24,
		fontFamily: Fonts.sansBold,
		color: Colors.textPrimary,
		marginBottom: 26,
	},
	personRow: {
		flexDirection: 'row',
		alignItems: 'center',
		marginBottom: 21,
	},
	avatar: {
		width: 59,
		height: 59,
		borderRadius: 30,
		marginRight: 17,
	},
	personInfo: {
		justifyContent: 'center',
	},
	personName: {
		fontSize: 20,
		fontFamily: Fonts.sansBold,
		color: Colors.textPrimary,
		marginBottom: 3,
	},
	personRole: {
		fontSize: 15,
		fontFamily: Fonts.sans,
		color: Colors.textSecondary,
	},
})