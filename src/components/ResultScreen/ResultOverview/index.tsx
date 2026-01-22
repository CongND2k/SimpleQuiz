import { useQuiz } from '../../../context/QuizContext'
import { Result } from '../../../types'
import { convertSeconds } from '../../../utils/helpers'
import { FC } from 'react'
import HighlightedText from '../../ui/HighlightedText'

interface ResultOverviewProps {
  result: Result[]
}

const ResultOverview: FC<ResultOverviewProps> = ({ result }) => {
  const { quizDetails, endTime, activeTotalQuestions, activeTotalScore } = useQuiz()

  const totalQuestionAttempted = result.length

  const obtainedScore = result
    .filter((item) => item.isMatch && typeof item.score === 'number')
    .reduce((accumulator, currentValue) => accumulator + (currentValue.score || 0), 0)

  // Passed if 60 or more than 60% marks
  const calculateStatus =
    activeTotalScore > 0 && (obtainedScore / activeTotalScore) * 100 >= 60
      ? 'Đạt'
      : 'Chưa đạt'

  return (
    <div className="mb-7 text-center md:mb-18">
      <p className="mt-4 text-lg font-medium">
        Bạn đã làm:{' '}
        <HighlightedText> {totalQuestionAttempted} </HighlightedText>/{' '}
        {activeTotalQuestions}
      </p>
      <p className="mt-4 text-lg font-medium">
        Điểm đạt được:<HighlightedText> {obtainedScore} </HighlightedText>/{' '}
        {activeTotalScore}
      </p>
      <p className="mt-4 text-lg font-medium">
        Thời gian làm bài:<HighlightedText> {convertSeconds(endTime)} </HighlightedText>
      </p>
      <p className="mt-4 text-lg font-medium">
        Trạng thái:<HighlightedText> {calculateStatus}</HighlightedText>
      </p>
      <p className="mt-4 text-lg font-medium">
        Số câu đúng:
        <HighlightedText> {result.filter((item) => item.isMatch).length} </HighlightedText>
      </p>
    </div>
  )
}

export default ResultOverview
