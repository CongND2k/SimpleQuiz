import { AppLogo, StartIcon } from '../../config/icons'
import { useQuiz } from '../../context/QuizContext'
import { ScreenTypes } from '../../types'
import { convertSeconds, shuffleArray } from '../../utils/helpers'
import Button from '../ui/Button'
import CenterCardContainer from '../ui/CenterCardContainer'
import HighlightedText from '../ui/HighlightedText'
import PageCenter from '../ui/PageCenter'

const QuizDetailsScreen = () => {
  const {
    setCurrentScreen,
    quizDetails,
    quizTopic,
    quizData,
    setQuizMode,
    setQuestions,
    setResult,
    setEndTime,
    setTimer,
    setActiveTotalQuestions,
    setActiveTotalScore,
    setIsTimerEnabled,
  } = useQuiz()

  const { selectedQuizTopic, totalQuestions, totalScore, totalTime } = quizDetails

  const goToQuestionScreen = () => {
    const fullQuestions = quizData[quizTopic]?.questions ?? []
    const shouldShuffle = quizDetails.totalQuestions !== quizDetails.totalScore
    const nextQuestions = shouldShuffle ? shuffleArray(fullQuestions) : fullQuestions
    setQuestions(nextQuestions)
    setResult([])
    setEndTime(0)
    setActiveTotalQuestions(quizDetails.totalQuestions)
    setActiveTotalScore(quizDetails.totalScore)
    setIsTimerEnabled(true)
    setQuizMode('exam')
    setTimer(quizDetails.totalTime)
    setCurrentScreen(ScreenTypes.QuestionScreen)
  }

  const goToReviewScreen = () => {
    setQuizMode('review')
    setCurrentScreen(ScreenTypes.ReviewScreen)
  }

  return (
    <PageCenter light justifyCenter>
      <CenterCardContainer>
        <div className="text-app-logo mb-8 text-center md:mb-12">
          <AppLogo width={220} />
        </div>
        {/* <h2 className="text-theme-color text-3xl font-bold">QUIZ</h2> */}

        <div className="mt-4 mb-10 max-w-[500px] text-center text-xl font-medium">
          <p className="text-5 mt-4 leading-[1.3] font-medium">
            Chủ đề đã chọn: <HighlightedText>{selectedQuizTopic}</HighlightedText>
          </p>

          <p className="text-5 mt-4 leading-[1.3] font-medium">
            Tổng số câu cần làm:{' '}
            <HighlightedText>{totalQuestions}</HighlightedText>
          </p>
          <p className="text-5 mt-4 leading-[1.3] font-medium">
            Tổng điểm: <HighlightedText>{totalScore}</HighlightedText>
          </p>
          <p className="text-5 mt-4 leading-[1.3] font-medium">
            Tổng thời gian: <HighlightedText>{convertSeconds(totalTime)}</HighlightedText>
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-4">
          <Button text="Quay lại" onClick={() => setCurrentScreen(ScreenTypes.QuizTopicsScreen)} bold />
          <Button text="Ôn tập" onClick={goToReviewScreen} bold />
          <Button
            text="Kiểm tra"
            icon={<StartIcon />}
            iconPosition="left"
            onClick={goToQuestionScreen}
            bold
          />
        </div>
      </CenterCardContainer>
    </PageCenter>
  )
}

export default QuizDetailsScreen
