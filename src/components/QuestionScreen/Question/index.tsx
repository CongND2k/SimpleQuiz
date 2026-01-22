import { FC } from 'react'

import CodeSnippet from '../../ui/CodeSnippet'
import QuizImage from '../../ui/QuizImage'
import RightAnswer from '../../ResultScreen/RightAnswer'
import Answer from '../Answer'

interface QuestionTypes {
  question: string
  code?: string
  image?: string
  type: string
  choices: string[]
  correctAnswers: string[]
  selectedAnswer: string[]
  handleAnswerSelection: (e: React.ChangeEvent<HTMLInputElement>) => void
  showFeedback: boolean
  isMatch: boolean | null
  disabled: boolean
}

const Question: FC<QuestionTypes> = ({
  question,
  code,
  image,
  type,
  choices,
  correctAnswers,
  selectedAnswer,
  handleAnswerSelection,
  showFeedback,
  isMatch,
  disabled,
}) => {
  const showCorrectAnswers = showFeedback && isMatch === false

  return (
    <div className="mt-8 mb-10 max-w-full md:max-w-[88%]">
      <h2 className="text-primary-text mb-6 whitespace-pre-line text-[18px] leading-[1.3] font-medium sm:text-[20px] md:text-[24px] lg:text-[26px] xl:text-[28px]">
        {question}
      </h2>
      {/* if question contains code snippet then show code */}
      {code && <CodeSnippet code={code} language="javascript" />}
      {/* if question contains an image */}
      {image && <QuizImage image={image} />}
      <div className="max-w-full md:max-w-[78%]">
        {choices.map((choice, index) => (
          <Answer
            choice={choice}
            index={index}
            key={index}
            onChange={handleAnswerSelection}
            type={type}
            selectedAnswer={selectedAnswer}
            correctAnswers={correctAnswers}
            showFeedback={showFeedback}
            disabled={disabled}
          />
        ))}
      </div>
      {showCorrectAnswers && (
        <RightAnswer correctAnswers={correctAnswers} choices={choices} />
      )}
    </div>
  )
}

export default Question
