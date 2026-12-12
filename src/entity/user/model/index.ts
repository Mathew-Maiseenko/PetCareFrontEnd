import { create } from 'zustand'
import { devtools } from 'zustand/middleware'

import { createEmptyProviderProfile } from '../lib/empty-provider-profile'
import {
	PetProfile,
	ProviderRole,
	UserOwnerProfile,
	UserProfile,
	UserRole,
} from '../types'
import { fetchOwnerProfile as apiFetchOwnerProfile } from '@/shared/api/ownerProfile'
import { fetchMyPets } from '@/shared/api/pet'

const emptyProviderProfile = createEmptyProviderProfile()
const ownerProfile: UserOwnerProfile = {
	name: '',
	firstName: '',
	birthDate: '',
	phone: '',
	avatarUri: null,
}

export const emptyPetProfile: PetProfile = {
	id: '',
	name: '',
	type: '',
	breed: '',
	age: '',
	avatarUri: null,
	description: '',
	fullDescription: '',
	action: '',
	vaccination: false,
}

const petProfile: PetProfile = {
	id: 'temp-id',
	name: 'Гудбой',
	type: 'Собака',
	breed: 'Хаски',
	age: '11 лет',
	avatarUri:
		'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSJyXRNDfHFpN31XaHpvbe_81Nz9s5V6bi3pZYu2WDLsSg7RWZY8pHsYUxn&s=10',
	description:
		'Гудбой — одиннадцатилетний хаски. Его день строится вокруг движения: в 7 утра — короткий выгул, после завтрака...',
	fullDescription:
		'Гудбой — одиннадцатилетний хаски. Его день строится вокруг движения: в 7 утра — короткий выгул, после завтрака — обязательный час покоя. Главное событие — двухчасовая активная прогулка днём (бег, игры в догонялки, буксировка), без этого он будет грызть всё в квартире. Вечером — спокойный променад. Очень разговорчивый. Обожает рыть ямы и обдумывает побеги при любой возможности — никогда не оставляйте его одного без привязи. Летом нужен постоянный доступ к прохладной воде и тени.',
	action: 'связаться с хозяином питомца; доставить в вет клинику',
	vaccination: false,
}

type SharedProfileFields = Pick<
	UserProfile,
	'name' | 'firstName' | 'birthDate' | 'phone' | 'avatarUri'
>

export type UserProfileState = {
	profiles: Record<ProviderRole, UserProfile | UserOwnerProfile | PetProfile>
	setProviderProfile: (role: ProviderRole, profile: UserProfile) => void
	updateProviderProfile: (
		role: ProviderRole,
		patch: Partial<SharedProfileFields>,
	) => void
	fetchOwnerProfile: () => Promise<void>
	petsList: PetProfile[]
	fetchPetsList: () => Promise<void>
}

export const useUserProfileStore = create<UserProfileState>()(
	devtools(
		set => ({
			profiles: {
				[UserRole.PET_NURSE]: emptyProviderProfile,
				[UserRole.PET_HOTEL]: { ...emptyProviderProfile },
				[UserRole.PET_OWNER]: ownerProfile,
				[UserRole.PET]: petProfile,
			},
			setProviderProfile: (role, profile) =>
				set(state => ({
					profiles: {
						...state.profiles,
						[role]: profile,
					},
				})),
			updateProviderProfile: (role, patch) =>
				set(state => ({
					profiles: {
						...state.profiles,
						[role]: {
							...state.profiles[role],
							...patch,
						} as UserProfile | UserOwnerProfile | PetProfile,
					},
				})),
			fetchOwnerProfile: async () => {
				try {
					const data = await apiFetchOwnerProfile()
					const mappedProfile: UserOwnerProfile = {
						name: data.name || '',
						firstName: data.name || '',
						birthDate: '',
						phone: data.phone,
						avatarUri: data.avatar,
					}

					set(state => ({
						profiles: {
							...state.profiles,
							[UserRole.PET_OWNER]: mappedProfile,
						},
					}))
				} catch (error) {
					console.error('Ошибка загрузки профиля владельца:', error)
				}
			},
			petsList: [],
			fetchPetsList: async () => {
				try {
					const data = await fetchMyPets()
					const mappedPets: PetProfile[] = data.map(pet => ({
						id: pet.id,
						name: pet.name || 'Без имени',
						type: pet.type || 'Не указан',
						breed: pet.breed,
						age: pet.age ? `${pet.age} лет` : '',
						avatarUri: pet.avatar,
						description: pet.description || '',
						vaccination: false,
						fullDescription: pet.description || '',
						action:
							pet.characteristics && pet.characteristics.length > 0
								? pet.characteristics.join(', ')
								: 'Не указано',
					}))

					set({ petsList: mappedPets })
				} catch (error) {
					console.error('Ошибка загрузки списка питомцев:', error)
				}
			},
		}),
		{ name: 'UserProfileStore' },
	),
)
