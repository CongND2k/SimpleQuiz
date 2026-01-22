import fs from 'fs'
import path from 'path'

const root = process.cwd()
const dataDir = path.join(root, 'src', 'data', 'QuizQuestions')
const outputPath = path.join(root, 'electron', 'quiz-data.json')

const readJson = (fileName) => {
  const filePath = path.join(dataDir, fileName)
  return JSON.parse(fs.readFileSync(filePath, 'utf8'))
}

const quizData = {
  'Nhận thức chung': readJson('nhanThucChung.json'),
  'Hậu cần - Kỹ thuật': readJson('hauCanKyThuat.json'),
}

fs.mkdirSync(path.dirname(outputPath), { recursive: true })
fs.writeFileSync(outputPath, JSON.stringify(quizData, null, 2))

console.log(`Generated ${outputPath}`)
