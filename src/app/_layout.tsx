import {
	Nunito_500Medium,
	Nunito_700Bold,
	useFonts,
} from '@expo-google-fonts/nunito'
import { useAuthStore } from '@/shared/auth/model'
import { Stack } from 'expo-router'
import * as SplashScreen from 'expo-splash-screen'
import { useEffect } from 'react'
import { SafeAreaProvider } from 'react-native-safe-area-context'

SplashScreen.preventAutoHideAsync()

export default function Layout() {
	const hydrateAuth = useAuthStore(state => state.hydrate)
	const [fontsLoaded, fontError] = useFonts({
		Nunito_500Medium,
		Nunito_700Bold,
	})

	useEffect(() => {
		hydrateAuth()
	}, [hydrateAuth])

	useEffect(() => {
		if (fontsLoaded || fontError) {
			SplashScreen.hideAsync()
		}
	}, [fontsLoaded, fontError])

	if (!fontsLoaded && !fontError) {
		return null
	}

	return (
		<SafeAreaProvider>
			<Stack screenOptions={{ headerShown: false }} />
		</SafeAreaProvider>
	)
}
