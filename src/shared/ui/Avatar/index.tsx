import { Colors } from '@/shared/styles'
import ProfileIcon from '@/shared/ui/Icons/Profile'
import { Image, View } from 'react-native'

import { styles } from './styles'
import { AvatarProps } from './types'

const DEFAULT_AVATAR = require('@/assets/images/default_avatar.png')
export function Avatar({ uri, size = 112, style, ...props }: AvatarProps) {
	const borderRadius = size / 2

	if (!uri) {
		return (
			<Image
                source={DEFAULT_AVATAR}
                style={[
                    styles.image,
                    { width: size, height: size, borderRadius },
                    style,
                ]}
                {...props}
            />
		)
	}

	return (
		<Image
			source={{ uri }}
			style={[
				styles.image,
				{ width: size, height: size, borderRadius },
				style,
			]}
			{...props}
		/>
	)
}
