import { Dispatch, SetStateAction } from 'react'
import { Question, Topic } from '../data/QuizQuestions'

export enum ScreenTypes {
  SplashScreen,
  QuizTopicsScreen,
  QuizDetailsScreen,
  ReviewScreen,
  QuestionScreen,
  ResultScreen,
}

export interface Result extends Question {
  selectedAnswer: string[]
  isMatch: boolean
}

export type QuizMode = 'exam' | 'review'

export type QuizContextTypes = {
  currentScreen: ScreenTypes
  setCurrentScreen: Dispatch<SetStateAction<ScreenTypes>>
  quizTopic: string
  selectQuizTopic: (type: string) => void
  questions: Question[]
  setQuestions: Dispatch<SetStateAction<any[]>>
  result: Result[]
  setResult: Dispatch<SetStateAction<any[]>>
  timer: number
  setTimer: Dispatch<SetStateAction<number>>
  endTime: number
  setEndTime: Dispatch<SetStateAction<number>>
  quizData: Record<string, Topic>
  quizMode: QuizMode
  setQuizMode: Dispatch<SetStateAction<QuizMode>>
  activeTotalQuestions: number
  setActiveTotalQuestions: Dispatch<SetStateAction<number>>
  activeTotalScore: number
  setActiveTotalScore: Dispatch<SetStateAction<number>>
  isTimerEnabled: boolean
  setIsTimerEnabled: Dispatch<SetStateAction<boolean>>
  quizDetails: {
    totalQuestions: number
    totalScore: number
    totalTime: number
    perQuestionTime: number
    selectedQuizTopic: string
  }
}
