import cn from 'classnames'
import { FC } from 'react'

interface AnswerProps {
  index: number
  choice: string
  type: string
  selectedAnswer: string[]
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void
  correctAnswers: string[]
  showFeedback: boolean
  disabled: boolean
}

const Answer: FC<AnswerProps> = ({
  onChange,
  index,
  choice,
  type,
  selectedAnswer,
  correctAnswers,
  showFeedback,
  disabled,
}) => {
  // Convert index to alphabet character to show ABCD before question
  const label = String.fromCharCode(65 + index)
  const isCorrect = showFeedback && correctAnswers.includes(choice)
  const isWrong = showFeedback && selectedAnswer.includes(choice) && !correctAnswers.includes(choice)

  return (
    <div
      key={index}
      className={cn(
        'text-secondary-text mt-[13px] rounded-2xl border text-[16px] font-medium sm:mt-[14px] md:mt-[15px] md:text-[17px] md:font-normal lg:mt-[16px] lg:text-[18px]',
        disabled ? 'cursor-not-allowed' : 'cursor-pointer',
        showFeedback
          ? cn('border-border bg-answer-bg', {
              'border-success bg-success-light border': isCorrect,
              'border-danger bg-danger-light border': isWrong,
            })
          : selectedAnswer.includes(choice)
            ? 'border-theme-color bg-selected-answer transition-all duration-200 ease-in'
            : 'border-border bg-answer-bg',
      )}
    >
      <label
        className={cn(
          'flex whitespace-pre-line p-[14px] md:p-[18px]',
          disabled ? 'cursor-not-allowed' : 'cursor-pointer'
        )}
      >
        <span>{label}.</span>
        <input
          name={choice}
          // radio is for checked one option and checkbox is for checked multiple options
          type={type === 'MAQs' ? 'checkbox' : 'radio'}
          checked={selectedAnswer.includes(choice)}
          onChange={onChange}
          disabled={disabled}
          className="invisible m-0"
        />
        {choice}
      </label>
    </div>
  )
}

export default Answer
