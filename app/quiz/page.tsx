'use client'

import { useState, useEffect, useCallback } from 'react'
import { useRouter } from 'next/navigation'
import { questions } from '@/data/questions'
import { AnswerOption } from '@/types'
import {
  saveAnswers, loadAnswers, saveProgress, loadProgress,
  clearAssessment, getInviteCode, setInviteCode,
  verifyInviteCode, decrementInviteCode,
} from '@/lib/storage'
import ProgressBar from '@/components/ProgressBar'
import QuestionCard from '@/components/QuestionCard'
import Link from 'next/link'

const AUTO_ADVANCE_DELAY = 400

export default function QuizPage() {
  const router = useRouter()
  const [currentIndex, setCurrentIndex] = useState(0)
  const [answers, setAnswers] = useState<Record<number, AnswerOption>>({})
  const [isHydrated, setIsHydrated] = useState(false)
  const [isTransitioning, setIsTransitioning] = useState(false)
  const [showInvite, setShowInvite] = useState(false)
  const [inviteInput, setInviteInput] = useState('')
  const [inviteError, setInviteError] = useState('')
  const [inviteLoading, setInviteLoading] = useState(false)

  useEffect(() => {
    const savedAnswers = loadAnswers()
    const savedProgress = loadProgress()
    const code = getInviteCode()

    if (Object.keys(savedAnswers).length > 0) {
      setAnswers(savedAnswers as Record<number, AnswerOption>)
      setCurrentIndex(savedProgress)
    }

    if (!code) {
      setShowInvite(true)
    }
    setIsHydrated(true)
  }, [])

  const handleSubmitInvite = async () => {
    const code = inviteInput.trim().toUpperCase()
    if (!code) { setInviteError('请输入邀请码'); return }

    setInviteLoading(true)
    setInviteError('')
    const result = await verifyInviteCode(code)
    setInviteLoading(false)

    if (result.ok) {
      setInviteCode(code)
      setShowInvite(false)
    } else {
      setInviteError(result.error || '邀请码无效')
    }
  }

  const handleSelect = useCallback(
    (questionId: number, answer: AnswerOption) => {
      const newAnswers = { ...answers, [questionId]: answer }
      setAnswers(newAnswers)
      saveAnswers(newAnswers)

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

  const handleViewResult = async () => {
    const code = getInviteCode()
    if (code) await decrementInviteCode(code)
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

  // 邀请码弹窗
  if (showInvite) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-900 p-5">
        <div className="w-full max-w-sm rounded-2xl border border-amber-600/30 bg-slate-800 p-8 text-center shadow-2xl">
          <h2 className="mb-2 text-2xl font-bold text-amber-400">邀请码验证</h2>
          <p className="mb-6 text-sm text-slate-400">请输入邀请码开始商业卡点测评</p>
          <input
            type="text"
            value={inviteInput}
            onChange={e => setInviteInput(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && handleSubmitInvite()}
            placeholder="请输入8位邀请码"
            maxLength={8}
            className="mb-2 w-full rounded-lg border border-slate-600 bg-slate-900 px-4 py-3 text-center text-lg tracking-widest text-white placeholder-slate-500 focus:border-amber-500 focus:outline-none"
          />
          {inviteError && <p className="mb-2 text-sm text-red-400">{inviteError}</p>}
          <button
            onClick={handleSubmitInvite}
            disabled={inviteLoading}
            className="mt-2 w-full rounded-lg bg-amber-600 py-3 text-base font-semibold text-white hover:bg-amber-700 disabled:opacity-50"
          >
            {inviteLoading ? '验证中...' : '验证并开始'}
          </button>
          <p className="mt-4 text-xs text-slate-500">如需获取邀请码，请联系 Annie 教练</p>
          <Link href="/" className="mt-2 inline-block text-xs text-slate-500 hover:text-slate-300">返回首页</Link>
        </div>
      </div>
    )
  }

  const question = questions[currentIndex]
  const isLastQuestion = currentIndex === questions.length - 1
  const hasAnsweredCurrent = !!answers[question.id]
  const totalAnswered = Object.keys(answers).length

  return (
    <div className="min-h-screen bg-slate-50">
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

      <div className="section-container pt-6">
        <ProgressBar current={currentIndex} total={questions.length} />
      </div>

      <div className="section-container py-8">
        <div className={`transition-opacity duration-200 ${isTransitioning ? 'opacity-0' : 'opacity-100'}`}>
          <QuestionCard
            question={question}
            selectedAnswer={answers[question.id]}
            onSelect={handleSelect}
          />
        </div>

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
