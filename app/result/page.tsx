'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { AnswerOption, AssessmentResult } from '@/types'
import { loadAnswers, clearAssessment, hasCompletedAssessment } from '@/lib/storage'
import { calculateResults } from '@/lib/scoring'
import ResultCard from '@/components/ResultCard'
import Link from 'next/link'

export default function ResultPage() {
  const router = useRouter()
  const [result, setResult] = useState<AssessmentResult | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!hasCompletedAssessment()) {
      router.replace('/quiz')
      return
    }
    const answers = loadAnswers() as Record<number, AnswerOption>
    setResult(calculateResults(answers))
    setLoading(false)
  }, [router])

  const handleRetake = () => {
    clearAssessment()
    router.push('/quiz')
  }

  if (loading || !result) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <div className="text-sm text-slate-400">正在生成你的诊断结果...</div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-slate-50">
      <header className="border-b border-slate-100 bg-white">
        <div className="section-container flex items-center justify-between py-3">
          <Link href="/" className="text-sm text-slate-400 hover:text-slate-600">
            返回首页
          </Link>
          <span className="text-sm font-medium text-amber-600">诊断结果</span>
        </div>
      </header>
      <div className="section-container py-8">
        <ResultCard result={result} onRetake={handleRetake} />
      </div>
    </div>
  )
}
