import { useAuthStore } from '@/shared/auth/model'
import axios from 'axios'

import { API_BASE_URL } from './config'

export const apiClient = axios.create({
	baseURL: `${API_BASE_URL}/api`,
	headers: {
		Accept: 'application/json',
		'Content-Type': 'application/json',
	},
})

apiClient.interceptors.request.use(config => {
	const token = useAuthStore.getState().accessToken

	if (token) {
		config.headers.Authorization = `Bearer ${token}`
	}

	return config
})
