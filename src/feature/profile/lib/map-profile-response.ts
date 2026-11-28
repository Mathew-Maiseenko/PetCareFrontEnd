import { UserCountry, UserProfile } from '@/entity/user/types'
import { resolveApiMediaUrl } from '@/shared/api/resolve-media-url'
import { ProfileResponseDto } from '@/shared/api/types'

const mapCountry = (country: string): UserCountry =>
	country === UserCountry.Belarus ? UserCountry.Belarus : UserCountry.Russia

export const mapProfileResponseToUserProfile = (
	dto: ProfileResponseDto,
): UserProfile => ({
	name: dto.name ?? '',
	firstName: dto.firstName?.trim() ? dto.firstName : (dto.name ?? ''),
	birthDate: dto.birthDate ?? '',
	phone: dto.phone,
	country: mapCountry(dto.country),
	avatarUri: resolveApiMediaUrl(dto.avatarUri),
	description: dto.description ?? '',
	fullDescription: dto.fullDescription ?? dto.description ?? '',
	rating: dto.rating ?? 0,
	reviewsCount: dto.reviewsCount ?? 0,
	services: dto.services ?? [],
	workCities: dto.workCities ?? [],
	priceFrom: dto.priceFrom ?? 0,
})