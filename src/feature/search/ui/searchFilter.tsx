import { View, Text, StyleSheet, ScrollView, Pressable } from 'react-native'
import { Colors, Fonts } from '@/shared/styles'
import SortIcon from '@/shared/ui/Icons/Sort'
import FilterIcon from '@/shared/ui/Icons/Filter'
import { router, useLocalSearchParams } from 'expo-router'
import { useState } from 'react'

export function SearchFilters() {
    const { q, role, priceFrom, priceTo, experienceFrom, experienceTo, education, date, contract, sort, city } = useLocalSearchParams()
    const handleFilterPress = (newRole?: string, newContract?: string, newSort?: string) => {
        const params = new URLSearchParams()
        
        if (q) {
            params.append('q', q as string)
        }
        if (priceFrom) {
            params.append('priceFrom', priceFrom as string)
        }
        if (priceTo) {
            params.append('priceTo', priceTo as string)
        }
        if (experienceFrom) {
            params.append('experienceFrom', experienceFrom as string)
        }
        if (experienceTo) {
            params.append('experienceTo', experienceTo as string)
        }
        if (education === 'true') {
            params.append('education', 'true')
        }
        if (date) {
            params.append('date', date as string)
        }
        if (city) {
            params.append('city', city as string)
        }
        if (newRole) {
            params.append('role', newRole)
        }
        if (newContract) {
            params.append('contract', newContract)
        }
        if (newSort) {
            params.append('sort', newSort)
        }
        router.push(`/pet-owner/search?${params.toString()}`)
    }

    const handleOpenFilters = () => {
        const params = new URLSearchParams()
        if (q) {
            params.append('q', q as string)
        }
        if (role) {
            params.append('role', role as string)
        }
        if (priceFrom) {
            params.append('priceFrom', priceFrom as string)
        }
        if (priceTo) {
            params.append('priceTo', priceTo as string)
        }
        if (experienceFrom) {
            params.append('experienceFrom', experienceFrom as string)
        }
        if (experienceTo) {
            params.append('experienceTo', experienceTo as string)
        }
        if (education === 'true') {
            params.append('education', 'true')
        }
        if (date) {
            params.append('date', date as string)
        }
        if (contract === 'true') {
            params.append('contract', 'true')
        }
        if (sort) {
            params.append('sort', sort as string)
        }
        if (city) {
            params.append('city', city as string)
        }
        router.push(`/pet-owner/search/filter?${params.toString()}`)
    }
    return (
        <View style={styles.container}>
            <View style={styles.topRow}>
                <Pressable style={styles.row} onPress={() => handleFilterPress(undefined, undefined, 'popular')}>
                    <SortIcon/>
					<Text style={[styles.text, { marginLeft: 8 }]}>Популярные</Text>
                </Pressable>
                <Pressable style={styles.row} onPress={handleOpenFilters}>
					<FilterIcon/>
					<Text style={[styles.text, { marginLeft: 8 }]}>Фильтры</Text>
				</Pressable>
            </View>
            <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ paddingHorizontal: 24 }}>
				<Pressable 
                    onPress={() => handleFilterPress()} 
                    style={[styles.tag, !role && !contract && styles.tagActive]}>
                    <Text style={styles.tagText}>Акции</Text>
                </Pressable>
				<Pressable 
                    onPress={() => handleFilterPress('pet_nurse')} 
                    style={[styles.tag, role === 'pet_nurse' && styles.tagActive]}>
                    <Text style={styles.tagText}>Зооняня</Text>
                </Pressable>
				<Pressable 
                    onPress={() => handleFilterPress('pet_hotel')} 
                    style={[styles.tag, role === 'pet_hotel' && styles.tagActive]}>
                    <Text style={styles.tagText}>Зоогостинница</Text>
                </Pressable>
				<Pressable 
                    onPress={() => handleFilterPress(undefined, 'true')} 
                    style={[styles.tag, contract === 'true' && styles.tagActive]}>
                    <Text style={styles.tagText}>По договору</Text>
                </Pressable>
			</ScrollView>
        </View>
    )
}

const styles = StyleSheet.create({
	container: { 
        marginTop: 26,
        marginBottom: 39
    },
	topRow: {
		flexDirection: 'row',
		justifyContent: 'space-between',
		paddingHorizontal: 24,
		marginBottom: 26,
	},
	row: { 
        flexDirection: 'row', 
        alignItems: 'center' 
    },
	text: { 
        fontSize: 15, 
        fontFamily: Fonts.sans,
        color: Colors.textPrimary 
    },
	tag: {
		paddingHorizontal: 20,
		paddingVertical: 8,
		borderRadius: 10,
		backgroundColor: '#EBEBEB',
		marginRight: 8,
	},
	tagActive: { 
        backgroundColor: Colors.buttonPrimary 
    },
	tagText: { 
        fontSize: 14, 
        fontFamily: Fonts.sans,
        color: Colors.textPrimary
    },
})