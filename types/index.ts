export type ResultType = 'hidden' | 'overload' | 'misaligned' | 'isolated'

export type AnswerOption = 'A' | 'B' | 'C' | 'D'

export interface QuestionOption {
  label: AnswerOption
  text: string
  type: ResultType
  score: number
}

export interface Question {
  id: number
  text: string
  options: QuestionOption[]
}

// body uses simple markup:
//   • = bullet item (consecutive • lines form a list)
//   1. 2. = numbered item
//   > = callout / highlight
//   blank line = paragraph break
export interface ResultSection {
  title: string
  body: string
}

export interface ResultContent {
  resultType: ResultType
  typeName: string
  title: string
  subtitle: string
  sections: ResultSection[]
  ctaSection: {
    title: string
    description: string
    buttonText: string
    secondaryButton?: string
  }
}

export interface AssessmentResult {
  primary: ResultType
  secondary: ResultType
  scores: Record<ResultType, number>
  primaryContent: ResultContent
  secondaryContent: ResultContent
}

export interface BookingFormData {
  name: string
  contact: string
  business: string
  challenge: string
  resonance: string
}
