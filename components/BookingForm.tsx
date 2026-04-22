'use client'

import { useState } from 'react'
import { BookingFormData } from '@/types'

interface BookingFormProps {
  resultType?: string
}

export default function BookingForm({ resultType }: BookingFormProps) {
  const [form, setForm] = useState<BookingFormData>({
    name: '',
    contact: '',
    business: '',
    challenge: '',
    resonance: '',
  })
  const [errors, setErrors] = useState<Partial<Record<keyof BookingFormData, string>>>()
  const [submitted, setSubmitted] = useState(false)

  const validate = (): boolean => {
    const e: Partial<Record<keyof BookingFormData, string>> = {}
    if (!form.name.trim()) e.name = '请填写姓名'
    if (!form.contact.trim()) e.contact = '请填写联系方式'
    if (!form.challenge.trim()) e.challenge = '请描述你最想突破的问题'
    setErrors(e)
    return Object.keys(e).length === 0
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!validate()) return

    // TODO: 接入后端 API 或表单服务
    // fetch('/api/booking', { method: 'POST', body: JSON.stringify({ ...form, resultType }) })
    console.log('Booking submitted:', { ...form, resultType })
    setSubmitted(true)
  }

  const update = (field: keyof BookingFormData, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }))
    if (errors?.[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }))
    }
  }

  if (submitted) {
    return (
      <div className="card text-center">
        <div className="mb-4 text-4xl">
          <span className="inline-block h-16 w-16 rounded-full bg-amber-100 leading-[4rem] text-amber-600">
            &#10003;
          </span>
        </div>
        <h2 className="mb-2 text-xl font-bold text-slate-900">提交成功</h2>
        <p className="leading-relaxed text-slate-500">
          感谢你的预约。我会尽快通过你留下的联系方式与你取得联系，为你安排"优势驱动的商业卡点深诊"。
        </p>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="card space-y-5">
      <Field
        label="姓名"
        value={form.name}
        error={errors?.name}
        onChange={(v) => update('name', v)}
        placeholder="你希望我怎么称呼你"
      />
      <Field
        label="联系方式（微信 / 邮箱 / 手机）"
        value={form.contact}
        error={errors?.contact}
        onChange={(v) => update('contact', v)}
        placeholder="方便我联系到你的方式"
        required
      />
      <Field
        label="当前业务 / 服务"
        value={form.business}
        error={errors?.business}
        onChange={(v) => update('business', v)}
        placeholder="简单描述你目前在做的事（选填）"
      />
      <Field
        label="你现在最想突破的商业问题"
        value={form.challenge}
        error={errors?.challenge}
        onChange={(v) => update('challenge', v)}
        placeholder="一句话描述你当前最想解决的问题"
        required
        textarea
      />
      <Field
        label="做完测评最有共鸣的一句话"
        value={form.resonance}
        error={errors?.resonance}
        onChange={(v) => update('resonance', v)}
        placeholder="测评结果中哪句话最触动你？（选填）"
        textarea
      />
      <button type="submit" className="btn-primary w-full">
        提交预约
      </button>
    </form>
  )
}

function Field({ label, value, error, onChange, placeholder, required, textarea }: {
  label: string
  value: string
  error?: string
  onChange: (v: string) => void
  placeholder: string
  required?: boolean
  textarea?: boolean
}) {
  const cls = `w-full rounded-lg border bg-white px-4 py-3 text-sm text-slate-700 placeholder:text-slate-400
    transition-colors focus:border-amber-400 focus:outline-none focus:ring-2 focus:ring-amber-100
    ${error ? 'border-red-300' : 'border-slate-200'}`

  return (
    <div className="space-y-1.5">
      <label className="block text-sm font-medium text-slate-700">
        {label}{required && <span className="ml-0.5 text-red-400">*</span>}
      </label>
      {textarea ? (
        <textarea value={value} onChange={(e) => onChange(e.target.value)} placeholder={placeholder} rows={3} className={cls} />
      ) : (
        <input type="text" value={value} onChange={(e) => onChange(e.target.value)} placeholder={placeholder} className={cls} />
      )}
      {error && <p className="text-xs text-red-500">{error}</p>}
    </div>
  )
}
