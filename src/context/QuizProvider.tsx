import { ReactNode, useEffect, useState } from 'react'
import { buildQuizRecord, QuizRecordData, Topic, quiz } from '../data/QuizQuestions'
import { QuizContextTypes, Result, ScreenTypes } from '../types'
import { QuizContext, initialState } from './QuizContext'

type QuizProviderProps = {
  children: ReactNode
}

const QuizProvider = ({ children }: QuizProviderProps) => {
  const [timer, setTimer] = useState<number>(initialState.timer)
  const [endTime, setEndTime] = useState<number>(initialState.endTime)
  const [quizTopic, setQuizTopic] = useState<string>(initialState.quizTopic)
  const [result, setResult] = useState<Result[]>(initialState.result)
  const [quizData, setQuizData] = useState<Record<string, Topic>>(quiz)
  const [quizMode, setQuizMode] = useState<'exam' | 'review'>('exam')
  const [activeTotalQuestions, setActiveTotalQuestions] = useState<number>(
    initialState.activeTotalQuestions
  )
  const [activeTotalScore, setActiveTotalScore] = useState<number>(
    initialState.activeTotalScore
  )
  const [isTimerEnabled, setIsTimerEnabled] = useState<boolean>(
    initialState.isTimerEnabled
  )
  const [currentScreen, setCurrentScreen] = useState<ScreenTypes>(
    initialState.currentScreen
  )

  const [questions, setQuestions] = useState(quiz[initialState.quizTopic].questions)

  const currentTopic = quizData[quizTopic] ?? quiz[initialState.quizTopic]
  const { questions: quizQuestions, totalQuestions, totalScore, totalTime } = currentTopic
  const perQuestionTime =
    currentTopic.perQuestionTime ?? (Math.floor((totalTime || 0) / totalQuestions) || 15)
  const resolvedTotalTime = totalTime || totalQuestions * perQuestionTime

  useEffect(() => {
    const loadExternalData = async () => {
      if (!window.electronAPI?.readQuizData) {
        return
      }
      try {
        const externalData = (await window.electronAPI.readQuizData()) as
          | QuizRecordData
          | null
        if (externalData && Object.keys(externalData).length > 0) {
          setQuizData(buildQuizRecord(externalData))
        }
      } catch {
        // ignore external data errors
      }
    }

    loadExternalData()
  }, [])

  const selectQuizTopic = (topic: string) => {
    setQuizTopic(topic)
  }

  useEffect(() => {
    setTimer(perQuestionTime)
    setQuestions(quizQuestions)
    setResult([])
    setEndTime(0)
    setActiveTotalQuestions(totalQuestions)
    setActiveTotalScore(totalScore)
    setIsTimerEnabled(true)
    setQuizMode('exam')
  }, [
    perQuestionTime,
    quizQuestions,
    quizTopic,
    quizData,
    setEndTime,
    setQuestions,
    setResult,
    setTimer,
    totalQuestions,
    totalScore,
    setQuizMode,
  ])

  const quizDetails = {
    totalQuestions,
    totalScore,
    totalTime: resolvedTotalTime,
    perQuestionTime,
    selectedQuizTopic: quizTopic,
  }

  const quizContextValue: QuizContextTypes = {
    currentScreen,
    setCurrentScreen,
    quizTopic,
    selectQuizTopic,
    questions,
    setQuestions,
    result,
    setResult,
    quizDetails,
    timer,
    setTimer,
    endTime,
    setEndTime,
    quizData,
    quizMode,
    setQuizMode,
    activeTotalQuestions,
    setActiveTotalQuestions,
    activeTotalScore,
    setActiveTotalScore,
    isTimerEnabled,
    setIsTimerEnabled,
  }

  return <QuizContext.Provider value={quizContextValue}>{children}</QuizContext.Provider>
}

export default QuizProvider
