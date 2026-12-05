import { UserRole } from '@/entity/user/types'
import { getRegisteredUser } from '@/feature/registr/lib/storage/get-registered-user'
import { getApiErrorMessage } from '@/shared/api/get-api-error-message'
import { useAuthStore } from '@/shared/auth/model'
import {
	createContext,
	ReactNode,
	useCallback,
	useContext,
	useEffect,
	useMemo,
	useRef,
	useState,
} from 'react'
import { Alert } from 'react-native'

import {
	dismissServiceReview,
	getPendingServiceReview,
	submitServiceReview,
} from '../api/service-review'
import { OwnerServiceReviewSheet } from '../ui/owner-service-review-sheet'
import { PendingServiceReview } from './types'

type OwnerServiceReviewContextValue = {
	pending: PendingServiceReview | null
}

const OwnerServiceReviewContext =
	createContext<OwnerServiceReviewContextValue | null>(null)

export const OwnerServiceReviewProvider = ({
	children,
}: {
	children: ReactNode
}) => {
	const accessToken = useAuthStore(state => state.accessToken)
	const hydrated = useAuthStore(state => state.hydrated)
	const hasFetchedRef = useRef(false)

	const [pending, setPending] = useState<PendingServiceReview | null>(null)
	const [visible, setVisible] = useState(false)
	const [rating, setRating] = useState(0)
	const [comment, setComment] = useState('')
	const [isSubmitting, setIsSubmitting] = useState(false)

	useEffect(() => {
		if (!hydrated || !accessToken || hasFetchedRef.current) {
			return
		}

		const user = getRegisteredUser()
		if (user?.role !== UserRole.PET_OWNER) {
			return
		}

		hasFetchedRef.current = true

		let cancelled = false

		void (async () => {
			try {
				const data = await getPendingServiceReview()
				if (cancelled || !data) {
					return
				}
				setPending(data)
				setVisible(true)
			} catch (error) {
				if (!cancelled) {
					Alert.alert(
						'Ошибка',
						getApiErrorMessage(
							error,
							'Не удалось загрузить запрос на отзыв',
						),
					)
				}
			}
		})()

		return () => {
			cancelled = true
		}
	}, [accessToken, hydrated])

	const closeSheet = useCallback(() => {
		setVisible(false)
		setPending(null)
		setRating(0)
		setComment('')
	}, [])

	const handleDismiss = useCallback(async () => {
		const orderId = pending?.orderId
		if (!orderId) {
			closeSheet()
			return
		}
		try {
			await dismissServiceReview(orderId)
			closeSheet()
		} catch (error) {
			Alert.alert(
				'Ошибка',
				getApiErrorMessage(error, 'Не удалось закрыть окно отзыва'),
			)
		}
	}, [closeSheet, pending?.orderId])

	const handleSubmit = useCallback(async () => {
		if (!pending || rating < 1) {
			return
		}

		setIsSubmitting(true)
		try {
			await submitServiceReview({
				orderId: pending.orderId,
				rating,
				comment: comment.trim(),
			})
			closeSheet()
		} catch (error) {
			Alert.alert(
				'Ошибка',
				getApiErrorMessage(error, 'Не удалось отправить отзыв'),
			)
		} finally {
			setIsSubmitting(false)
		}
	}, [closeSheet, comment, pending, rating])

	const contextValue = useMemo(() => ({ pending }), [pending])

	return (
		<OwnerServiceReviewContext.Provider value={contextValue}>
			{children}
			<OwnerServiceReviewSheet
				visible={visible}
				pending={pending}
				rating={rating}
				comment={comment}
				isSubmitting={isSubmitting}
				onRatingChange={setRating}
				onCommentChange={setComment}
				onSubmit={handleSubmit}
				onDismiss={handleDismiss}
			/>
		</OwnerServiceReviewContext.Provider>
	)
}

export const useOwnerServiceReview = () => {
	const context = useContext(OwnerServiceReviewContext)

	if (!context) {
		throw new Error(
			'useOwnerServiceReview must be used within OwnerServiceReviewProvider',
		)
	}

	return context
}