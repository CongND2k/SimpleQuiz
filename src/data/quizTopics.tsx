import { ReactNode } from 'react'
import Angular from '../assets/icons/angular.svg?react'
import BulbIcon from '../assets/icons/bulb.svg?react'
import CSS from '../assets/icons/css-3.svg?react'
import Django from '../assets/icons/dj.svg?react'
import Gatsby from '../assets/icons/gatsby.svg?react'
import JavaScript from '../assets/icons/javascript.svg?react'
import Kotlin from '../assets/icons/kotlin.svg?react'
import Laravel from '../assets/icons/laravel.svg?react'
import Python from '../assets/icons/python.svg?react'
import ReactIcon from '../assets/icons/react.svg?react'
import quizTopicsData from './quizTopics.json'

type QuizTopic = {
  title: string
  icon: ReactNode
  disabled?: boolean
}

type QuizTopicData = {
  title: string
  icon: string
  disabled?: boolean
}

const iconMap: Record<string, ReactNode> = {
  react: <ReactIcon />,
  javascript: <JavaScript />,
  python: <Python />,
  'general-knowledge': <BulbIcon />,
  gatsby: <Gatsby />,
  angular: <Angular />,
  django: <Django />,
  css: <CSS />,
  kotlin: <Kotlin />,
  laravel: <Laravel />,
}

export const quizTopics: QuizTopic[] = (quizTopicsData as QuizTopicData[]).map(
  (topic) => ({
    ...topic,
    icon: iconMap[topic.icon] ?? null,
  })
)
