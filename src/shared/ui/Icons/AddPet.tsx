import { Colors } from '@/shared/styles'
import Svg, { Circle, Path, SvgProps, G, Defs, ClipPath, Rect } from 'react-native-svg'

const DEFAULT_COLOR = Colors.iconAccent || '#000000'
const YELLOW_COLOR = '#FEBC46'

export default function AddPet({
	color = DEFAULT_COLOR,
	width = 38,
	height = 38,
	...props
}: SvgProps) {
	return (
		<Svg
            width={width}
            height={height}
            viewBox='0 0 39 45'
            fill='none'
            {...props}
        >
            <Path
                d='M6.29531 23.8987C5.95287 28.0222 9.06335 31.3895 13.2012 31.3895H20.0356C24.6871 31.3895 27.8832 27.637 27.1127 23.0426C26.2994 18.2199 21.6479 14.2676 16.7539 14.2676C11.4462 14.2676 6.73762 18.6051 6.29531 23.8987Z'
                stroke={color}
                strokeWidth={2.7}
                strokeLinecap='round'
                strokeLinejoin='round'
            />
            <Path
                d='M14.9421 10.7006C16.9121 10.7006 18.5092 9.10352 18.5092 7.13348C18.5092 5.16344 16.9121 3.56641 14.9421 3.56641C12.972 3.56641 11.375 5.16344 11.375 7.13348C11.375 9.10352 12.972 10.7006 14.9421 10.7006Z'
                stroke={color}
                strokeWidth={2.7}
                strokeLinecap='round'
                strokeLinejoin='round'
            />
            <Path
                d='M24.6857 12.4124C26.2618 12.4124 27.5393 11.1348 27.5393 9.55874C27.5393 7.9827 26.2618 6.70508 24.6857 6.70508C23.1098 6.70508 21.832 7.9827 21.832 9.55874C21.832 11.1348 23.1098 12.4124 24.6857 12.4124Z'
                stroke={color}
                strokeWidth={2.7}
                strokeLinecap='round'
                strokeLinejoin='round'
            />
            <Path
                d='M29.9645 18.1204C31.1464 18.1204 32.1047 17.1621 32.1047 15.9802C32.1047 14.798 31.1464 13.8398 29.9645 13.8398C28.7825 13.8398 27.8242 14.798 27.8242 15.9802C27.8242 17.1621 28.7825 18.1204 29.9645 18.1204Z'
                stroke={color}
                strokeWidth={2.7}
                strokeLinecap='round'
                strokeLinejoin='round'
            />
            <Path
                d='M5.66616 15.266C7.24219 15.266 8.51982 13.9883 8.51982 12.4123C8.51982 10.8362 7.24219 9.55859 5.66616 9.55859C4.09013 9.55859 2.8125 10.8362 2.8125 12.4123C2.8125 13.9883 4.09013 15.266 5.66616 15.266Z'
                stroke={color}
                strokeWidth={2.7}
                strokeLinecap='round'
                strokeLinejoin='round'
            />
            <Circle cx='25.4624' cy='31.6108' r='9.53659' fill={YELLOW_COLOR} stroke={color} strokeWidth={2.7} />
            <Circle cx='25.4624' cy='31.6108' r='11.7866' stroke={YELLOW_COLOR} strokeWidth={2.5} />
            <G clipPath='url(#clip0_617_3703)'>
                <Path
                    d='M19.4219 31.8945L32.4626 31.7028'
                    stroke={color}
                    strokeWidth={2.7}
                    strokeLinecap='round'
                />
                <Path
                    d='M25.8281 25.373L25.8653 38.2234'
                    stroke={color}
                    strokeWidth={2.7}
                    strokeLinecap='round'
                />
            </G>
            <Defs>
                <ClipPath id='clip0_617_3703'>
                    <Rect
                        width={11.3909}
                        height={11.3909}
                        fill='white'
                        transform='translate(25.75 23.8398) rotate(45)'
                    />
                </ClipPath>
            </Defs>
        </Svg>
	)
}
