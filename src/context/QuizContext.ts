import { createContext, useContext } from 'react'
import { QuizContextTypes, ScreenTypes } from '../types'

export const initialState: QuizContextTypes = {
  currentScreen: ScreenTypes.SplashScreen,
  setCurrentScreen: () => {},
  quizTopic: 'Nhận thức chung',
  selectQuizTopic: () => {},
  questions: [],
  setQuestions: () => {},
  result: [],
  setResult: () => {},
  timer: 15,
  setTimer: () => {},
  endTime: 0,
  setEndTime: () => {},
  quizData: {},
  quizMode: 'exam',
  setQuizMode: () => {},
  activeTotalQuestions: 0,
  setActiveTotalQuestions: () => {},
  activeTotalScore: 0,
  setActiveTotalScore: () => {},
  isTimerEnabled: true,
  setIsTimerEnabled: () => {},
  quizDetails: {
    totalQuestions: 0,
    totalScore: 0,
    totalTime: 0,
    perQuestionTime: 15,
    selectedQuizTopic: 'Nhận thức chung',
  },
}

export const QuizContext = createContext<QuizContextTypes>(initialState)

export function useQuiz() {
  return useContext(QuizContext)
}
