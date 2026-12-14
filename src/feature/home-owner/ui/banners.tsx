import { FlatList, Image, View, StyleSheet, Dimensions, ActivityIndicator, Text } from 'react-native'
import { fetchBanners, BannerDto } from '../api/service-banners'
import { useEffect, useState } from 'react'
import { Colors, Fonts } from '@/shared/styles'

const { width } = Dimensions.get('window')
const BANNER_WIDTH = width * 0.88
const SPACING = 12
const LOCAL_BANNERS: Record<string, any> = {
	'banner.jpg': require('@/assets/images/banner.png'),
	'banner2.jpg': require('@/assets/images/banner2.png'),
	'banner3.jpg': require('@/assets/images/banner3.png'),
}

export default function BannerCarousel() {
	const [banners, setBanners] = useState<BannerDto[]>([])
	const [loading, setLoading] = useState(true)
	useEffect(() => {
		fetchBanners()
			.then(data => {
				setBanners(data)
				setLoading(false)
			})
			.catch(err => {
				console.error('Ошибка загрузки баннеров', err)
				setLoading(false)
			})
	}, [])
	if (loading) {
		return <ActivityIndicator style={{ marginTop: 40 }} />
	}

	if (banners.length === 0) {
		return <Text style={styles.emptyText}>Нет баннеров</Text>
	}
	return (
		<View style={styles.container}>
			<FlatList
				data={banners}
				horizontal
				showsHorizontalScrollIndicator={false}
				snapToInterval={BANNER_WIDTH + SPACING}
				decelerationRate='fast'
				initialScrollIndex={1}
				getItemLayout={(data, index) => ({
					length: BANNER_WIDTH + SPACING,
					offset: (BANNER_WIDTH + SPACING) * index,
					index,
				})}
				contentContainerStyle={{
					paddingHorizontal: (width - BANNER_WIDTH) / 2
				}}
				renderItem={({ item }) => {
					const imageSource = LOCAL_BANNERS[item.imageUrl]
					return (
						<View style={styles.bannerWrapper}>
							<Image
								source={imageSource}
								style={styles.bannerImage}
								resizeMode='cover'
							/>
						</View>
					)
				}}
				keyExtractor={(item) => item.id}
			/>
		</View>
	)
}

const styles = StyleSheet.create({
	container: {
		marginTop: 40,
	},
	bannerWrapper: {
		width: BANNER_WIDTH,
		marginRight: SPACING,
	},
	bannerImage: {
		width: '100%',
		height: 188,
		borderRadius: 22,
	},
	emptyText: {
		textAlign: 'center',
		marginTop: 20,
		fontSize: 16,
		fontFamily: Fonts.sans,
		color: Colors.placeholder
	}
})