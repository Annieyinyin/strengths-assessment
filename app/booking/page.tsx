'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import BookingForm from '@/components/BookingForm'
import Link from 'next/link'

export default function BookingPage() {
  const router = useRouter()
  const [resultType, setResultType] = useState<string>('')

  useEffect(() => {
    // Try to read result type from localStorage for context
    const answers = localStorage.getItem('assessment_answers')
    if (!answers) {
      router.replace('/quiz')
      return
    }
    // Could extract result type here if needed for form context
    setResultType('')
  }, [router])

  return (
    <div className="min-h-screen bg-slate-50">
      <header className="border-b border-slate-100 bg-white">
        <div className="section-container flex items-center justify-between py-3">
          <Link href="/result" className="text-sm text-slate-400 hover:text-slate-600">
            返回结果
          </Link>
          <span className="text-sm font-medium text-amber-600">预约深诊</span>
        </div>
      </header>

      <div className="section-container py-8">
        <div className="mb-8 text-center">
          <h1 className="mb-3 text-2xl font-bold text-slate-900">预约优势驱动的商业卡点深诊</h1>
          <p className="mx-auto max-w-md leading-relaxed text-slate-500">
            填写以下信息，我会尽快联系你，为你安排一对一的深度诊断 session。
          </p>
        </div>

        <div className="mx-auto max-w-lg">
          <BookingForm resultType={resultType} />
        </div>

        <div className="mt-8 text-center text-sm text-slate-400">
          <p>你的信息仅用于预约沟通，不会用于其他用途。</p>
        </div>
      </div>
    </div>
  )
}
