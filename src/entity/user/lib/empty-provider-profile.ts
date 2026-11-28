import { UserCountry, UserProfile } from '../types'

export const createEmptyProviderProfile = (): UserProfile => ({
	name: '',
	firstName: '',
	birthDate: '',
	phone: '',
	country: UserCountry.Russia,
	avatarUri: null,
	description: '',
	fullDescription: '',
	rating: 0,
	reviewsCount: 0,
	services: [],
	workCities: [],
	priceFrom: 0,
})