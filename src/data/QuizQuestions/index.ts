import CodeSnippet1 from '../../assets/images/code-snippet-1.png'
import BrandLogo from '../../assets/images/brand-logo.jpg'
import Car from '../../assets/images/car.jpg'
import Dish from '../../assets/images/dish.jpg'
import Mosque from '../../assets/images/mosque.jpg'
import Place from '../../assets/images/place.jpg'
import Reptile from '../../assets/images/reptile.jpg'
import hauCanKyThuatData from './hauCanKyThuat.json'
import nhanThucChungData from './nhanThucChung.json'

// Question Types
// 1. MCQs | Multiple Choice | single
// 2. boolean | true/false | single
// 3. MAQs | Multiple Answers | multiple

type Choice = string
type CorrectAnswers = string[]

export type Question = {
  question: string
  choices: Choice[]
  type: 'MCQs' | 'MAQs' | 'boolean'
  correctAnswers: CorrectAnswers
  score: number
  code?: string
  image?: string
}

export type Topic = {
  topic: string
  level: string
  totalQuestions: number
  totalScore: number
  totalTime: number
  questions: Question[]
}

export type TopicData = Omit<Topic, 'questions'> & {
  questions: (Omit<Question, 'image' | 'correctAnswers'> & {
    image?: string
    correctAnswers?: string[]
  })[]
}

const imageMap: Record<string, string> = {
  'code-snippet-1': CodeSnippet1,
  'brand-logo': BrandLogo,
  car: Car,
  dish: Dish,
  mosque: Mosque,
  place: Place,
  reptile: Reptile,
}

const normalizeChoice = (choice: string) => choice.replace(/\s*\.x$/i, '').trim()

const hydrateTopic = (topic: TopicData): Topic => ({
  ...topic,
  questions: topic.questions.map((question) => {
    const derivedCorrectAnswers: string[] = []
    const normalizedChoices = question.choices.map((choice) => {
      const hasMarker = /\s*\.x$/i.test(choice)
      const normalizedChoice = normalizeChoice(choice)
      if (hasMarker) {
        derivedCorrectAnswers.push(normalizedChoice)
      }
      return normalizedChoice
    })
    const normalizedCorrectAnswers = (question.correctAnswers ?? []).map((answer) =>
      normalizeChoice(answer)
    )
    const correctAnswers =
      normalizedCorrectAnswers.length > 0 ? normalizedCorrectAnswers : derivedCorrectAnswers

    return {
      ...question,
      choices: normalizedChoices,
      correctAnswers,
      image: question.image ? imageMap[question.image] ?? question.image : undefined,
    }
  }),
})

export type QuizRecordData = Record<string, TopicData>

export const buildQuizRecord = (record: QuizRecordData): Record<string, Topic> =>
  Object.fromEntries(
    Object.entries(record).map(([key, topic]) => [key, hydrateTopic(topic)])
  )

const hauCanKyThuat = hydrateTopic(hauCanKyThuatData as TopicData)
const nhanThucChung = hydrateTopic(nhanThucChungData as TopicData)

export const quiz: Record<string, Topic> = {
  'Nhận thức chung': nhanThucChung,
  'Hậu cần - Kỹ thuật': hauCanKyThuat,
}
