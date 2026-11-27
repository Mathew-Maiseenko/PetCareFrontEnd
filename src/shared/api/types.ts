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