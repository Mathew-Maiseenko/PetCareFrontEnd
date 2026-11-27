import { UserCountry, UserRole } from '@/entity/user/types'
import { RegisteredUserData } from '@/feature/registr/types/stored-user'
import { AuthUserDto } from '@/shared/api/types'

export const mapAuthUserToStored = (
	user: AuthUserDto,
	password: string,
): RegisteredUserData => {
	const meta = {
		phone: user.phone,
		country: user.country as UserCountry,
		password,
		registeredAt: new Date().toISOString(),
	}

	if (user.role === UserRole.PET_OWNER) {
		return {
			...meta,
			role: UserRole.PET_OWNER,
			name: user.name ?? '',
			petType: '',
			breed: '',
			age: 0,
			hasVaccination: false,
		}
	}

	if (user.role === UserRole.PET_NURSE) {
		return {
			...meta,
			role: UserRole.PET_NURSE,
			name: user.name ?? '',
			experienceYears: 0,
			cost: 0,
			hasEducation: false,
		}
	}

	return {
		...meta,
		role: UserRole.PET_HOTEL,
		hotelName: user.hotelName ?? '',
		address: '',
		worksByContract: false,
	}
}