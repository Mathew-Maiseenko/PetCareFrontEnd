export type PendingServiceReview = {
	orderId: string
	providerId: string
	providerName: string
	providerAvatarUrl: string | null
	serviceCompletedAt: string
}

export type SubmitServiceReviewPayload = {
	orderId: string
	rating: number
	comment: string
}