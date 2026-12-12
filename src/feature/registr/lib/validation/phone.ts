import { extractDigits } from './common'
import { invalid, valid, ValidationResult } from './types'

const BELARUS_PHONE_LENGTH = 12

export const validatePhone = (phone: string): ValidationResult => {
	const digits = extractDigits(phone)

	if (!digits) {
		return invalid('Введите номер телефона')
	}

	if (digits.length !== BELARUS_PHONE_LENGTH) {
		return invalid(
			'Номер Беларуси должен содержать 12 цифр (+375 XX XXX XX XX)',
		)
	}

	if (!digits.startsWith('375')) {
		return invalid('Номер Беларуси должен начинаться с +375')
	}

	return valid()
}