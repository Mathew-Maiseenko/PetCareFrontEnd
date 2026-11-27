import axios from 'axios'

export const getApiErrorMessage = (error: unknown, fallback: string): string => {
	if (!axios.isAxiosError(error)) {
		return fallback
	}

	const message = error.response?.data?.message

	if (typeof message === 'string' && message.length > 0) {
		return message
	}

	if (error.message === 'Network Error') {
		return 'Нет связи с сервером'
	}

	return fallback
}