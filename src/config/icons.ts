import { createElement, type ImgHTMLAttributes } from 'react'
import CheckIcon from '../assets/icons/check.svg?react'
import Next from '../assets/icons/next.svg?react'
import Refresh from '../assets/icons/refresh.svg?react'
import TimerIcon from '../assets/icons/timer.svg?react'
import StartIcon from '../assets/icons/start.svg?react'
import Sun from '../assets/icons/sun.svg?react'
import Moon from '../assets/icons/moon.svg?react'

const AppLogo = (props: ImgHTMLAttributes<HTMLImageElement>) =>
  createElement('img', {
    src: `${import.meta.env.BASE_URL}Logo.png`,
    alt: 'App Logo',
    ...props,
  })

export { AppLogo, CheckIcon, Next, Refresh, TimerIcon, StartIcon, Sun, Moon }
