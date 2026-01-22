import { useCallback, useEffect, useMemo, useState } from 'react'
import cn from 'classnames'
import { AppLogo, StartIcon } from '../../config/icons'
import { useQuiz } from '../../context/QuizContext'
import { ScreenTypes } from '../../types'
import Button from '../ui/Button'
import CenterCardContainer from '../ui/CenterCardContainer'
import HighlightedText from '../ui/HighlightedText'
import PageCenter from '../ui/PageCenter'

type ReviewCache = Record<string, Record<string, { isMatch: boolean }>>

const ReviewScreen = () => {
  const {
    quizTopic,
    quizDetails,
    quizData,
    setQuestions,
    setResult,
    setEndTime,
    setTimer,
    setCurrentScreen,
    setActiveTotalQuestions,
    setActiveTotalScore,
    setIsTimerEnabled,
    setQuizMode,
  } = useQuiz()

  const allQuestions = useMemo(
    () => quizData[quizTopic]?.questions ?? [],
    [quizData, quizTopic]
  )
  const [startIndex, setStartIndex] = useState(0)
  const [count, setCount] = useState(0)
  const [onlyWrong, setOnlyWrong] = useState(false)
  const [useTimer, setUseTimer] = useState(true)
  const [reviewCache, setReviewCache] = useState<ReviewCache>({})

  useEffect(() => {
    try {
      const stored = localStorage.getItem('xeven-quiz-review')
      setReviewCache(stored ? JSON.parse(stored) : {})
    } catch {
      setReviewCache({})
    }
  }, [])

  const wrongQuestions = useMemo(() => {
    const topicCache = reviewCache[quizTopic] ?? {}
    return allQuestions.filter((question) => topicCache[question.question]?.isMatch === false)
  }, [allQuestions, quizTopic, reviewCache])

  const displayQuestions = onlyWrong ? wrongQuestions : allQuestions

  useEffect(() => {
    setStartIndex(0)
    setCount(displayQuestions.length)
  }, [displayQuestions.length, quizTopic])

  const goToDetails = () => {
    setCurrentScreen(ScreenTypes.QuizDetailsScreen)
  }

  const startReview = useCallback(() => {
    if (displayQuestions.length === 0) {
      return
    }

    const safeStart = Math.min(Math.max(startIndex, 0), displayQuestions.length - 1)
    const safeCount = Math.min(
      Math.max(Number.isFinite(count) ? count : 0, 1),
      displayQuestions.length - safeStart
    )
    const selectedQuestions = displayQuestions.slice(safeStart, safeStart + safeCount)

    setQuestions(selectedQuestions)
    setResult([])
    setEndTime(0)
    setActiveTotalQuestions(selectedQuestions.length)
    setActiveTotalScore(
      selectedQuestions.reduce((sum, question) => sum + (question.score || 0), 0)
    )
    setIsTimerEnabled(useTimer)
    setQuizMode('review')
    setTimer(quizDetails.perQuestionTime)
    setCurrentScreen(ScreenTypes.QuestionScreen)
  }, [
    count,
    displayQuestions,
    quizDetails.perQuestionTime,
    setActiveTotalQuestions,
    setActiveTotalScore,
    setCurrentScreen,
    setEndTime,
    setIsTimerEnabled,
    setQuizMode,
    setQuestions,
    setResult,
    setTimer,
    startIndex,
    useTimer,
  ])

  return (
    <PageCenter light justifyCenter>
      <CenterCardContainer>
        <div className="text-app-logo mb-8 text-center md:mb-12">
          <AppLogo width={220} />
        </div>
        <h2 className="mb-4 text-center text-3xl font-bold">ÔN TẬP</h2>
        <p className="text-center text-xl leading-7 font-medium">
          Chọn câu bắt đầu và số lượng câu để ôn tập.
        </p>

        <div className="mt-6 flex flex-wrap items-center justify-center gap-6 text-base font-medium">
          <label className="flex items-center gap-2">
            <input
              type="checkbox"
              checked={useTimer}
              onChange={(event) => setUseTimer(event.target.checked)}
            />
            Bật thời gian
          </label>
          <label className="flex items-center gap-2">
            <input
              type="checkbox"
              checked={onlyWrong}
              onChange={(event) => setOnlyWrong(event.target.checked)}
            />
            Chỉ ôn câu sai trước đó
          </label>
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-center gap-4 text-base font-medium">
          <label className="flex items-center gap-2">
            Câu bắt đầu:
            <HighlightedText>{startIndex + 1}</HighlightedText>
          </label>
          <label className="flex items-center gap-2">
            Số lượng:
            <input
              type="number"
              min={1}
              max={Math.max(displayQuestions.length, 1)}
              value={count}
              onChange={(event) => setCount(Number(event.target.value))}
              className="border-border bg-answer-bg w-20 rounded-md border px-2 py-1 text-center"
            />
          </label>
          <span>
            Tổng: <HighlightedText>{displayQuestions.length}</HighlightedText>
          </span>
        </div>

        {onlyWrong && displayQuestions.length === 0 ? (
          <p className="text-darker-grey mt-6 text-center text-base font-medium">
            Chưa có câu sai trước đó để ôn lại.
          </p>
        ) : (
          <div className="mt-6 grid max-w-[700px] grid-cols-5 gap-2 sm:grid-cols-6 md:grid-cols-8">
            {displayQuestions.map((question, index) => {
              const topicCache = reviewCache[quizTopic] ?? {}
              const cached = topicCache[question.question]
              const isSelected = index === startIndex
              const isCorrect = cached?.isMatch === true
              const isWrong = cached?.isMatch === false

              return (
                <button
                  type="button"
                  key={`${question.question}-${index}`}
                  onClick={() => setStartIndex(index)}
                  className={cn(
                    'border-border bg-answer-bg flex h-10 w-10 items-center justify-center rounded-md border text-sm font-semibold transition-colors',
                    isSelected && 'border-theme-color border-2',
                    isCorrect && 'border-success bg-success-light border',
                    isWrong && 'border-danger bg-danger-light border'
                  )}
                >
                  {index + 1}
                </button>
              )
            })}
          </div>
        )}

        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <Button text="Quay lại" onClick={goToDetails} bold />
          <Button
            text="Ôn tập"
            icon={<StartIcon />}
            iconPosition="left"
            onClick={startReview}
            bold
            disabled={displayQuestions.length === 0}
          />
        </div>
      </CenterCardContainer>
    </PageCenter>
  )
}

export default ReviewScreen
