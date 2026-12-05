import { apiClient } from '@/shared/api/client'

import {
	PendingServiceReview,
	SubmitServiceReviewPayload,
} from '../model/types'

type PendingServiceReviewDto = {
	orderId: string
	providerId: string
	providerName: string
	providerAvatarUrl: string | null
	serviceCompletedAt: string
}

const mapPending = (dto: PendingServiceReviewDto): PendingServiceReview => ({
	orderId: String(dto.orderId),
	providerId: String(dto.providerId),
	providerName: dto.providerName,
	providerAvatarUrl: dto.providerAvatarUrl,
	serviceCompletedAt: dto.serviceCompletedAt,
})

export const getPendingServiceReview =
	async (): Promise<PendingServiceReview | null> => {
		const { status, data } = await apiClient.get<PendingServiceReviewDto>(
			'/pet-owner/pending-service-review',
			{
				validateStatus: code => code === 200 || code === 204,
			},
		)

		if (status === 204 || !data) {
			return null
		}

		return mapPending(data)
	}

export const submitServiceReview = async (
	payload: SubmitServiceReviewPayload,
): Promise<void> => {
	await apiClient.post('/pet-owner/service-reviews', {
		orderId: payload.orderId,
		rating: payload.rating,
		comment: payload.comment,
	})
}

export const dismissServiceReview = async (orderId: string): Promise<void> => {
	await apiClient.post(
		`/pet-owner/pending-service-review/${orderId}/dismiss`,
	)
}