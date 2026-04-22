'use client'

import { Question, AnswerOption } from '@/types'

interface QuestionCardProps {
  question: Question
  selectedAnswer?: AnswerOption
  onSelect: (questionId: number, answer: AnswerOption) => void
}

export default function QuestionCard({ question, selectedAnswer, onSelect }: QuestionCardProps) {
  return (
    <div className="space-y-5">
      <h2 className="text-lg font-semibold leading-relaxed text-slate-800">
        {question.text}
      </h2>
      <div className="space-y-3">
        {question.options.map((option) => {
          const isSelected = selectedAnswer === option.label
          return (
            <button
              key={option.label}
              type="button"
              onClick={() => onSelect(question.id, option.label)}
              className={`option-card w-full text-left ${isSelected ? 'selected' : ''}`}
            >
              <span className="flex gap-3">
                <span
                  className={`flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-full text-sm font-semibold
                    ${isSelected ? 'bg-amber-500 text-white' : 'bg-slate-100 text-slate-500'}`}
                >
                  {option.label}
                </span>
                <span className={`text-[15px] leading-relaxed ${isSelected ? 'text-amber-900' : 'text-slate-600'}`}>
                  {option.text}
                </span>
              </span>
            </button>
          )
        })}
      </div>
    </div>
  )
}
