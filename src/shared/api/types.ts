import { UserRole } from '@/entity/user/types'

export type AuthUserDto = {
	id: string
	role: UserRole
	phone: string
	country: string
	name: string | null
	hotelName: string | null
}

export type AuthResponseDto = {
	accessToken: string
	user: AuthUserDto
}

export type ProfileBasicUpdateDto = {
	firstName: string
	birthDate?: string
	phone: string
}

export type ProfileDetailsUpdateDto = {
	services: string[]
	workCities: string[]
	fullDescription: string
}

export type ProfileResponseDto = {
	role: UserRole
	phone: string
	country: string
	name: string | null
	firstName: string | null
	birthDate: string | null
	avatarUri: string | null
	description: string | null
	fullDescription: string | null
	rating: number | null
	reviewsCount: number | null
	services: string[] | null
	workCities: string[] | null
	priceFrom: number | null
	experienceYears: number | null
	hasEducation: boolean | null
	hotelName: string | null
	address: string | null
	worksByContract: boolean | null
}