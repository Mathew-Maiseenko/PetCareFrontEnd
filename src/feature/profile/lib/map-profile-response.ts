import { UserProfile } from '@/entity/user/types'
import { ProfileResponseDto } from '@/shared/api/types'

export const mapProfileResponseToUserProfile = (
	dto: ProfileResponseDto,
): UserProfile => ({
	name: dto.name ?? '',
	firstName: dto.firstName?.trim() ? dto.firstName : (dto.name ?? ''),
	birthDate: dto.birthDate ?? '',
	phone: dto.phone,
	avatarUri: dto.avatarUri,
	description: dto.description ?? '',
	fullDescription: dto.fullDescription ?? dto.description ?? '',
	rating: dto.rating ?? 0,
	reviewsCount: dto.reviewsCount ?? 0,
	services: dto.services ?? [],
	workCities: dto.workCities ?? [],
	priceFrom: dto.priceFrom ?? 0,
})