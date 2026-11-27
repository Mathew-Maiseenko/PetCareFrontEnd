import { STORAGE_KEYS } from '@/shared/storage/keys'
import { storage } from '@/shared/storage/mmkv'
import { create } from 'zustand'

type AuthState = {
	accessToken: string | null
	hydrated: boolean
	hydrate: () => void
	setToken: (token: string | null) => void
}

export const useAuthStore = create<AuthState>((set, get) => ({
	accessToken: null,
	hydrated: false,
	hydrate: () => {
		if (get().hydrated) {
			return
		}

		const token = storage.getString(STORAGE_KEYS.ACCESS_TOKEN) ?? null
		set({ accessToken: token, hydrated: true })
	},
	setToken: token => {
		if (token) {
			storage.set(STORAGE_KEYS.ACCESS_TOKEN, token)
		} else {
			storage.remove(STORAGE_KEYS.ACCESS_TOKEN)
		}

		set({ accessToken: token })
	},
}))