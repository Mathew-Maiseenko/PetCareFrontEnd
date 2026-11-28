import { API_BASE_URL } from './config'

export const resolveApiMediaUrl = (
	path: string | null | undefined,
): string | null => {
	if (!path) {
		return null
	}
	if (
		path.startsWith('http://') ||
		path.startsWith('https://') ||
		path.startsWith('file:') ||
		path.startsWith('content:')
	) {
		return path
	}
	if (path.startsWith('/')) {
		return `${API_BASE_URL}${path}`
	}
	return path
}

export const isLocalMediaUri = (uri: string | null | undefined): boolean =>
	!!uri &&
	(uri.startsWith('file:') ||
		uri.startsWith('content:') ||
		uri.startsWith('ph:'))