'use client'

import { useState, useEffect, useCallback } from 'react'
import { useRouter } from 'next/navigation'
import { questions } from '@/data/questions'
import { AnswerOption } from '@/types'
import { saveAnswers, loadAnswers, saveProgress, loadProgress, clearAssessment } from '@/lib/storage'
import ProgressBar from '@/components/ProgressBar'
import QuestionCard from '@/components/QuestionCard'
import Link from 'next/link'

const AUTO_ADVANCE_DELAY = 400 // ms after selection before auto-advancing

export default function QuizPage() {
  const router = useRouter()
  const [currentIndex, setCurrentIndex] = useState(0)
  const [answers, setAnswers] = useState<Record<number, AnswerOption>>({})
  const [isHydrated, setIsHydrated] = useState(false)
  const [isTransitioning, setIsTransitioning] = useState(false)

  // Hydrate from localStorage on mount
  useEffect(() => {
    const savedAnswers = loadAnswers()
    const savedProgress = loadProgress()
    if (Object.keys(savedAnswers).length > 0) {
      setAnswers(savedAnswers as Record<number, AnswerOption>)
      setCurrentIndex(savedProgress)
    }
    setIsHydrated(true)
  }, [])

  const handleSelect = useCallback(
    (questionId: number, answer: AnswerOption) => {
      const newAnswers = { ...answers, [questionId]: answer }
      setAnswers(newAnswers)
      saveAnswers(newAnswers)

      // Auto-advance after brief delay for visual feedback
      setIsTransitioning(true)
      setTimeout(() => {
        if (currentIndex < questions.length - 1) {
          const nextIndex = currentIndex + 1
          setCurrentIndex(nextIndex)
          saveProgress(nextIndex)
        }
        setIsTransitioning(false)
      }, AUTO_ADVANCE_DELAY)
    },
    [answers, currentIndex],
  )

  const handleBack = () => {
    if (currentIndex > 0) {
      const prevIndex = currentIndex - 1
      setCurrentIndex(prevIndex)
      saveProgress(prevIndex)
    }
  }

  const handleViewResult = () => {
    router.push('/result')
  }

  const handleRetake = () => {
    clearAssessment()
    setAnswers({})
    setCurrentIndex(0)
  }

  if (!isHydrated) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <div className="text-sm text-slate-400">加载中...</div>
      </div>
    )
  }

  const question = questions[currentIndex]
  const isLastQuestion = currentIndex === questions.length - 1
  const hasAnsweredCurrent = !!answers[question.id]
  const totalAnswered = Object.keys(answers).length

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <header className="border-b border-slate-100 bg-white">
        <div className="section-container flex items-center justify-between py-3">
          <Link href="/" className="text-sm text-slate-400 hover:text-slate-600">
            返回首页
          </Link>
          {totalAnswered > 0 && (
            <button
              onClick={handleRetake}
              className="text-sm text-slate-400 hover:text-slate-600"
            >
              重新开始
            </button>
          )}
        </div>
      </header>

      {/* Progress */}
      <div className="section-container pt-6">
        <ProgressBar current={currentIndex} total={questions.length} />
      </div>

      {/* Question */}
      <div className="section-container py-8">
        <div className={`transition-opacity duration-200 ${isTransitioning ? 'opacity-0' : 'opacity-100'}`}>
          <QuestionCard
            question={question}
            selectedAnswer={answers[question.id]}
            onSelect={handleSelect}
          />
        </div>

        {/* Navigation */}
        <div className="mt-8 flex items-center justify-between">
          <button
            onClick={handleBack}
            disabled={currentIndex === 0}
            className="btn-secondary disabled:opacity-30"
          >
            上一题
          </button>

          {isLastQuestion && hasAnsweredCurrent ? (
            <button onClick={handleViewResult} className="btn-primary">
              查看结果
            </button>
          ) : (
            <span className="text-sm text-slate-400">
              选择后自动进入下一题
            </span>
          )}
        </div>
      </div>
    </div>
  )
}
