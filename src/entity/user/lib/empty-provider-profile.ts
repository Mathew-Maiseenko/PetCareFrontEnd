import { UserProfile } from '../types'

export const createEmptyProviderProfile = (): UserProfile => ({
	name: '',
	firstName: '',
	birthDate: '',
	phone: '',
	avatarUri: null,
	description: '',
	fullDescription: '',
	rating: 0,
	reviewsCount: 0,
	services: [],
	workCities: [],
	priceFrom: 0,
})