import { clearRegisteredUser } from '@/feature/registr/lib/storage/clear-registered-user'
import { useAuthStore } from '@/shared/auth/model'
import { router } from 'expo-router'

export const useLogout = () => {
	const setToken = useAuthStore(state => state.setToken)

	return () => {
		setToken(null)
		clearRegisteredUser()
		router.replace('/')
	}
}
