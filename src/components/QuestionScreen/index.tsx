import { FC, useCallback, useEffect, useRef, useState } from 'react'
import { AppLogo, CheckIcon, Next } from '../../config/icons'
import { useQuiz } from '../../context/QuizContext'
import { useTimer } from '../../hooks'
import { ScreenTypes } from '../../types'
import Button from '../ui/Button'
import ModalWrapper from '../ui/ModalWrapper'
import PageCenter from '../ui/PageCenter'
import Question from './Question'
import QuizHeader from './QuizHeader'

const QuestionScreen: FC = () => {
  const [activeQuestion, setActiveQuestion] = useState<number>(0)
  const [selectedAnswer, setSelectedAnswer] = useState<string[]>([])
  const [showResultModal, setShowResultModal] = useState<boolean>(false)
  const [showAnswerFeedback, setShowAnswerFeedback] = useState<boolean>(false)
  const [isQuestionSubmitted, setIsQuestionSubmitted] = useState<boolean>(false)
  const [isCurrentMatch, setIsCurrentMatch] = useState<boolean | null>(null)
  const feedbackTimeoutRef = useRef<number | null>(null)

  const {
    questions,
    quizDetails,
    result,
    setResult,
    setCurrentScreen,
    timer,
    setTimer,
    setEndTime,
    quizTopic,
    activeTotalQuestions,
    isTimerEnabled,
    quizMode,
  } = useQuiz()

  const currentQuestion = questions[activeQuestion]
  const perQuestionTime = quizDetails.perQuestionTime
  const isReviewMode = quizMode === 'review'

  const { question, type, choices, code, image, correctAnswers } = currentQuestion

  const saveReviewResult = useCallback(
    (questionText: string, isMatch: boolean) => {
      try {
        const cacheKey = 'xeven-quiz-review'
        const stored = localStorage.getItem(cacheKey)
        const cache = stored ? JSON.parse(stored) : {}
        const topicCache = cache[quizTopic] ?? {}
        topicCache[questionText] = { isMatch }
        cache[quizTopic] = topicCache
        localStorage.setItem(cacheKey, JSON.stringify(cache))
      } catch {
        // ignore storage errors
      }
    },
    [quizTopic]
  )

  const submitReviewAnswer = useCallback(
    (options?: { answer?: string[]; timedOut?: boolean }) => {
      if (isQuestionSubmitted) {
        return
      }

      const finalAnswer = options?.answer ?? selectedAnswer
      const isMatch: boolean =
        finalAnswer.length === correctAnswers.length &&
        finalAnswer.every((answer) => correctAnswers.includes(answer))

      const timeTaken = Math.max(perQuestionTime - timer, 0)
      setEndTime((prev) => prev + timeTaken)
      setResult((prev) => [...prev, { ...currentQuestion, selectedAnswer: finalAnswer, isMatch }])
      saveReviewResult(currentQuestion.question, isMatch)
      setIsQuestionSubmitted(true)
      setShowAnswerFeedback(true)
      setIsCurrentMatch(isMatch)

      if (options?.timedOut) {
        setTimer(0)
      }
    },
    [
      correctAnswers,
      currentQuestion,
      isQuestionSubmitted,
      perQuestionTime,
      saveReviewResult,
      selectedAnswer,
      setEndTime,
      setResult,
      setTimer,
      timer,
    ]
  )

  const submitExamAnswer = useCallback(
    (options?: { answer?: string[]; timedOut?: boolean; isFinal?: boolean }) => {
      const finalAnswer = options?.answer ?? selectedAnswer
      const isMatch: boolean =
        finalAnswer.length === correctAnswers.length &&
        finalAnswer.every((answer) => correctAnswers.includes(answer))

      setResult((prev) => [...prev, { ...currentQuestion, selectedAnswer: finalAnswer, isMatch }])
      saveReviewResult(currentQuestion.question, isMatch)

      if (options?.timedOut) {
        setTimer(0)
        setEndTime(quizDetails.totalTime)
        setShowResultModal(true)
      }

      if (options?.isFinal) {
        const timeTaken = Math.max(quizDetails.totalTime - timer, 0)
        setEndTime(timeTaken)
        setShowResultModal(true)
      }
    },
    [
      correctAnswers,
      currentQuestion,
      quizDetails.totalTime,
      saveReviewResult,
      selectedAnswer,
      setEndTime,
      setResult,
      setTimer,
      timer,
    ]
  )

  const onClickSubmit = () => {
    if (isReviewMode) {
      submitReviewAnswer()
    }
  }

  const onClickNextExam = () => {
    const isFinal = activeQuestion === questions.length - 1
    submitExamAnswer({ isFinal })
    if (!isFinal) {
      setActiveQuestion((prev) => prev + 1)
    }
  }

  const handleAnswerSelection = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, checked } = e.target
    if (isReviewMode && isQuestionSubmitted) {
      return
    }

    if (type === 'MAQs') {
      if (selectedAnswer.includes(name)) {
        setSelectedAnswer((prevSelectedAnswer) =>
          prevSelectedAnswer.filter((element) => element !== name)
        )
      } else {
        setSelectedAnswer((prevSelectedAnswer) => [...prevSelectedAnswer, name])
      }
    }

    if (type === 'MCQs' || type === 'boolean') {
      if (checked) {
        const nextAnswer = [name]
        setSelectedAnswer(nextAnswer)
        if (isReviewMode) {
          submitReviewAnswer({ answer: nextAnswer })
        }
      }
    }
  }

  const handleModal = () => {
    setCurrentScreen(ScreenTypes.ResultScreen)
    document.body.style.overflow = 'auto'
  }

  const goToNextStep = useCallback(() => {
    if (feedbackTimeoutRef.current !== null) {
      window.clearTimeout(feedbackTimeoutRef.current)
      feedbackTimeoutRef.current = null
    }

    if (activeQuestion !== questions.length - 1) {
      setActiveQuestion((prev) => prev + 1)
    } else {
      setShowResultModal(true)
    }
  }, [activeQuestion, questions.length])

  const handleTimeUp = useCallback(() => {
    if (isReviewMode) {
      submitReviewAnswer({ timedOut: true })
      return
    }
    submitExamAnswer({ timedOut: true })
  }, [isReviewMode, submitExamAnswer, submitReviewAnswer])

  const handleNumberKeySelect = useCallback(
    (event: KeyboardEvent) => {
      if ((isReviewMode && isQuestionSubmitted) || (isReviewMode && showAnswerFeedback)) {
        return
      }

      const target = event.target as HTMLElement | null
      if (target && ['INPUT', 'TEXTAREA'].includes(target.tagName)) {
        return
      }

      if (!/^[1-9]$/.test(event.key)) {
        return
      }

      const choiceIndex = Number(event.key) - 1
      if (choiceIndex < 0 || choiceIndex >= choices.length) {
        return
      }

      const choice = choices[choiceIndex]
      if (type === 'MAQs') {
        setSelectedAnswer((prevSelectedAnswer) =>
          prevSelectedAnswer.includes(choice)
            ? prevSelectedAnswer.filter((item) => item !== choice)
            : [...prevSelectedAnswer, choice]
        )
        return
      }

      const nextAnswer = [choice]
      setSelectedAnswer(nextAnswer)
      if (isReviewMode) {
        submitReviewAnswer({ answer: nextAnswer })
      }
    },
    [choices, isQuestionSubmitted, isReviewMode, showAnswerFeedback, submitReviewAnswer, type]
  )

  // to prevent scrolling when modal is opened
  useEffect(() => {
    if (showResultModal) {
      document.body.style.overflow = 'hidden'
    }
  }, [showResultModal])

  useEffect(() => {
    setSelectedAnswer([])
    setIsQuestionSubmitted(false)
    setShowAnswerFeedback(false)
    setIsCurrentMatch(null)
    if (isReviewMode) {
      setTimer(perQuestionTime)
    }
  }, [activeQuestion, isReviewMode, perQuestionTime, setTimer])

  useEffect(() => {
    if (!showAnswerFeedback || !isReviewMode) {
      return
    }

    feedbackTimeoutRef.current = window.setTimeout(() => {
      goToNextStep()
    }, 2000)

    return () => {
      if (feedbackTimeoutRef.current !== null) {
        window.clearTimeout(feedbackTimeoutRef.current)
        feedbackTimeoutRef.current = null
      }
    }
  }, [goToNextStep, isReviewMode, showAnswerFeedback])

  useEffect(() => {
    window.addEventListener('keydown', handleNumberKeySelect)
    return () => {
      window.removeEventListener('keydown', handleNumberKeySelect)
    }
  }, [handleNumberKeySelect])

  // timer hooks, handle conditions related to time
  useTimer(
    timer,
    setTimer,
    showResultModal || !isTimerEnabled || (isReviewMode && isQuestionSubmitted),
    handleTimeUp
  )

  return (
    <PageCenter>
      <div className="text-app-logo mt-3 mb-5 text-center md:my-12">
        <AppLogo className="w-[185px] md:w-[270px]" />
      </div>
      <div
        className="bg-card-bg relative mb-18 min-h-[500px] w-full rounded-sm p-4 pb-20 md:w-[900px] md:px-14 md:pt-8"
        onClick={isReviewMode && showAnswerFeedback ? goToNextStep : undefined}
        onKeyDown={
          isReviewMode && showAnswerFeedback
            ? (event) => {
                if (event.key === 'Enter' || event.key === ' ') {
                  goToNextStep()
                }
              }
            : undefined
        }
        role={isReviewMode && showAnswerFeedback ? 'button' : undefined}
        tabIndex={isReviewMode && showAnswerFeedback ? 0 : undefined}
      >
        <QuizHeader
          activeQuestion={activeQuestion}
          totalQuestions={activeTotalQuestions}
          timer={timer}
          isTimerEnabled={isTimerEnabled}
        />
        <Question
          question={question}
          code={code}
          image={image}
          choices={choices}
          type={type}
          correctAnswers={correctAnswers}
          handleAnswerSelection={handleAnswerSelection}
          selectedAnswer={selectedAnswer}
          showFeedback={isReviewMode && showAnswerFeedback}
          isMatch={isCurrentMatch}
          disabled={isReviewMode && isQuestionSubmitted}
        />
        <div className="absolute right-4 bottom-8 flex w-[90%] justify-end gap-5 md:right-15 md:w-auto md:justify-normal">
          <Button
            text={
              isReviewMode
                ? 'Nộp bài'
                : activeQuestion === questions.length - 1
                  ? 'Hoàn thành'
                  : 'Tiếp theo'
            }
            onClick={isReviewMode ? onClickSubmit : onClickNextExam}
            icon={<Next />}
            iconPosition="right"
            disabled={
              selectedAnswer.length === 0 || (isReviewMode ? isQuestionSubmitted : false)
            }
          />
        </div>
      </div>

      {/* finish quiz modal*/}
      {showResultModal && (
        <ModalWrapper
          title="Hoàn tất!"
          subtitle={`Bạn đã trả lời ${result.length} câu hỏi.`}
          onClick={handleModal}
          icon={<CheckIcon />}
          buttonTitle="XEM KẾT QUẢ"
        />
      )}
    </PageCenter>
  )
}

export default QuestionScreen
