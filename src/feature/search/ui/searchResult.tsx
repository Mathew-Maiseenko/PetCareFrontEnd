import { View, Text, Image, StyleSheet, Pressable, ActivityIndicator } from 'react-native'
import { Colors, Fonts } from '@/shared/styles'
import { router, useLocalSearchParams } from 'expo-router'
import { searchMasters, MasterSearchDto } from '../api/service-search'
import { resolveApiMediaUrl } from '@/shared/api/resolve-media-url'
import { useEffect, useState } from 'react'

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

export function SearchResults() {
	const params = useLocalSearchParams()
	const q = params.q as string
    const role = params.role as string
    const priceFrom = params.priceFrom as string
    const priceTo = params.priceTo as string
    const expFrom = params.experienceFrom as string
    const expTo = params.experienceTo as string
    const education = params.education as string
    const date = params.date as string
    const contract = params.contract as string
    const sort = params.sort as string
	const city = params.city as string
	const [results, setResults] = useState<MasterSearchDto[]>([])
    const [loading, setLoading] = useState(true)

	useEffect(() => {
		if (!q && !role && !priceFrom && !priceTo && !expFrom && !expTo && education !== 'true' && !date && contract !== 'true' && !sort && !city) {
            setResults([]);
            setLoading(false);
            return;
        }
		let pFrom: number | undefined = undefined;
        if (priceFrom) {
			const n = Number(priceFrom);
            if (!isNaN(n)) {
                pFrom = n;
            }
		}
        let pTo: number | undefined = undefined;
        if (priceTo) {
			const n = Number(priceTo);
            if (!isNaN(n)) {
                pTo = n;
            }
		}
        let eFrom: number | undefined = undefined;
        if (expFrom) {
			const n = Number(expFrom);
            if (!isNaN(n)) {
                eFrom = n;
            }
		}
        let eTo: number | undefined = undefined;
        if (expTo) {
			const n = Number(expTo);
            if (!isNaN(n)) {
                eTo = n;
            }
		}
        let hasEducation = false;
        if (education === 'true') {
			hasEducation = true;
		}
        let hasContract = false;
        if (contract === 'true') {
			hasContract = true;
		}
        searchMasters({query: q, role: role, priceFrom: pFrom, priceTo: pTo, experienceFrom: eFrom, experienceTo: eTo, education: hasEducation, date: date, contract: hasContract, sort: sort, city: city})
            .then(data => {
                setResults(data)
                setLoading(false)
            })
            .catch(err => {
                console.error('Ошибка поиска', err)
                setLoading(false)
            })
    }, [q, role, priceFrom, priceTo, expFrom, expTo, education, date, contract, sort, city])

	if (loading) {
        return <ActivityIndicator style={{ marginTop: 20 }} />
    }

    if (results.length === 0) {
        return <Text style={styles.emptyText}>Ничего не найдено</Text>
    }

	return (
		<View style={styles.container}>
			{results.map((person) => {
				let avatarSource = DEFAULT_AVATAR;
                if (person.avatar) {
                    avatarSource = { uri: resolveApiMediaUrl(person.avatar) || '' };
                }
				return (
				<Pressable key={person.id} style={styles.personRow} onPress={() => router.push(`/pet-owner/specialist?id=${person.id}`)}>
					<Image source={avatarSource} style={styles.avatar} />
					<View style={styles.info}>
						<Text style={styles.name}>{person.name}</Text>
						<Text style={styles.role}>{getRoleName(person.role)}</Text>
					</View>
				</Pressable>
			)
			})}
		</View>
	)
}

const styles = StyleSheet.create({
	container: { 
        paddingHorizontal: 24 
    },
	personRow: { 
        flexDirection: 'row', 
        alignItems: 'center', 
        marginBottom: 21 
    },
	avatar: { 
        width: 59, 
        height: 59, 
        borderRadius: 30, 
        marginRight: 13
    },
	info: { 
        justifyContent: 'center' 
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
        color: Colors.textSecondary,
    },
	emptyText: {
        textAlign: 'center',
        marginTop: 20,
        fontSize: 16,
        fontFamily: Fonts.sans,
        color: Colors.placeholder
    }
})