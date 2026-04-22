'use client'

import { AssessmentResult, ResultType, ResultSection } from '@/types'
import { RESULT_TYPE_NAMES, getSecondaryAnalysis } from '@/data/results'
import Link from 'next/link'
import { useRef, useState } from 'react'
import html2canvas from 'html2canvas'
import jsPDF from 'jspdf'

const TYPE_COLORS: Record<ResultType, { badge: string; bar: string }> = {
  hidden: { badge: 'bg-blue-100 text-blue-700', bar: 'bg-blue-400' },
  overload: { badge: 'bg-orange-100 text-orange-700', bar: 'bg-orange-400' },
  misaligned: { badge: 'bg-purple-100 text-purple-700', bar: 'bg-purple-400' },
  isolated: { badge: 'bg-teal-100 text-teal-700', bar: 'bg-teal-400' },
}

interface ResultCardProps {
  result: AssessmentResult
  onRetake: () => void
}

// Simple body renderer: supports • bullets, 1. numbered, > callout, ### subheadings, blank-line paragraphs
function renderBody(body: string) {
  const rawBlocks = body.split('\n\n')
  const elements: React.ReactNode[] = []

  let i = 0
  while (i < rawBlocks.length) {
    const block = rawBlocks[i]
    const lines = block.split('\n').filter((l) => l.trim())
    if (lines.length === 0) { i++; continue }

    // Callout (> prefix)
    if (lines.every((l) => l.trim().startsWith('>'))) {
      elements.push(
        <div key={i} className="my-5 rounded-xl border border-amber-200 bg-amber-50 px-5 py-4 text-base font-medium leading-relaxed text-amber-900">
          {lines.map((l, j) => (
            <span key={j}>{j > 0 && <br />}{l.replace(/^>\s*/, '')}</span>
          ))}
        </div>,
      )
      i++
      continue
    }

    // Bullet list (• or - prefix)
    if (lines.every((l) => /^[•\-\*]/.test(l.trim()))) {
      elements.push(
        <ul key={i} className="my-3 space-y-1.5 pl-1">
          {lines.map((l, j) => (
            <li key={j} className="flex gap-2 text-[15px] leading-relaxed text-slate-600">
              <span className="mt-2 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-amber-400" />
              <span>{l.replace(/^[•\-\*]\s*/, '')}</span>
            </li>
          ))}
        </ul>,
      )
      i++
      continue
    }

    // Numbered list (1. 2. prefix)
    if (lines.length >= 1 && /^\d+[.、]/.test(lines[0].trim())) {
      elements.push(
        <ol key={i} className="my-3 space-y-3">
          {lines.map((l, j) => (
            <li key={j} className="text-[15px] leading-relaxed text-slate-600">
              {l.replace(/^\d+[.、]\s*/, '')}
            </li>
          ))}
        </ol>,
      )
      i++
      continue
    }

    // Subheading (### prefix)
    if (lines[0].trim().startsWith('###')) {
      elements.push(
        <h4 key={i} className="mb-2 mt-6 text-base font-semibold text-slate-800">
          {lines[0].replace(/^###\s*/, '')}
        </h4>,
      )
      // Remaining lines in this block are paragraphs
      const rest = lines.slice(1)
      if (rest.length > 0) {
        elements.push(<p key={`${i}-rest`} className="my-3 text-[15px] leading-relaxed text-slate-600">{rest.join(' ')}</p>)
      }
      i++
      continue
    }

    // Regular paragraph — may contain inline bold
    elements.push(
      <p key={i} className="my-3 text-[15px] leading-relaxed text-slate-600">
        {lines.map((line, j) => renderInlineBold(line, `${i}-${j}`))}
      </p>,
    )
    i++
  }

  return elements
}

function renderInlineBold(text: string, keyPrefix: string) {
  const parts = text.split(/(\*\*[^*]+\*\*)/)
  return parts.map((part, j) => {
    if (part.startsWith('**') && part.endsWith('**')) {
      return <strong key={`${keyPrefix}-${j}`} className="font-semibold text-slate-800">{part.slice(2, -2)}</strong>
    }
    return j > 0 && j < parts.length ? <span key={`${keyPrefix}-${j}`}>{part}</span> : <span key={`${keyPrefix}-${j}`}>{part}</span>
  })
}

function SectionBlock({ section }: { section: ResultSection }) {
  return (
    <div className="py-6">
      <h2 className="mb-4 text-lg font-bold text-slate-900">{section.title}</h2>
      {renderBody(section.body)}
    </div>
  )
}

export default function ResultCard({ result, onRetake }: ResultCardProps) {
  const { primary, secondary, scores, primaryContent } = result
  const maxScore = 32
  const secondarySection = getSecondaryAnalysis(primary, secondary)
  const reportRef = useRef<HTMLDivElement>(null)
  const [downloading, setDownloading] = useState(false)

  const handleDownloadPDF = async () => {
    if (!reportRef.current || downloading) return
    setDownloading(true)
    try {
      const canvas = await html2canvas(reportRef.current, {
        scale: 2,
        useCORS: true,
        logging: false,
      })
      const imgData = canvas.toDataURL('image/png')
      const pdf = new jsPDF('p', 'mm', 'a4')
      const pageWidth = pdf.internal.pageSize.getWidth()
      const pageHeight = pdf.internal.pageSize.getHeight()
      const imgWidth = pageWidth - 20
      const imgHeight = (canvas.height * imgWidth) / canvas.width
      let heightLeft = imgHeight
      let position = 10

      pdf.addImage(imgData, 'PNG', 10, position, imgWidth, imgHeight)
      heightLeft -= (pageHeight - 20)

      while (heightLeft > 0) {
        position = heightLeft - imgHeight + 10
        pdf.addPage()
        pdf.addImage(imgData, 'PNG', 10, position, imgWidth, imgHeight)
        heightLeft -= (pageHeight - 20)
      }

      pdf.save(`优势商业卡点测评报告-${primaryContent.typeName}.pdf`)
    } catch (e) {
      console.error('PDF generation failed:', e)
    }
    setDownloading(false)
  }

  return (
    <div className="space-y-0 divide-y divide-slate-100" ref={reportRef}>
      {/* Primary Result Hero */}
      <div className="pb-8 text-center">
        <div className="mb-2 text-sm font-medium uppercase tracking-wider text-slate-400">
          你的主要商业卡点类型
        </div>
        <h1 className="mb-2 text-3xl font-bold text-slate-900">{primaryContent.title}</h1>
        <p className="text-lg leading-relaxed text-slate-500">{primaryContent.subtitle}</p>
      </div>

      {/* Score Overview */}
      <div className="py-8">
        <h2 className="mb-5 text-base font-semibold text-slate-800">四维得分分布</h2>
        <div className="space-y-3">
          {(Object.entries(scores) as [ResultType, number][])
            .sort((a, b) => b[1] - a[1])
            .map(([type, score]) => {
              const isPrimary = type === primary
              const pct = Math.round((score / maxScore) * 100)
              return (
                <div key={type} className="space-y-1">
                  <div className="flex items-center justify-between text-sm">
                    <span className={`inline-block rounded-full px-2.5 py-0.5 text-xs font-semibold ${TYPE_COLORS[type].badge}`}>
                      {RESULT_TYPE_NAMES[type]}
                    </span>
                    <span className="text-slate-500">{score} 分</span>
                  </div>
                  <div className="h-2.5 overflow-hidden rounded-full bg-slate-100">
                    <div
                      className={`h-full rounded-full transition-all duration-500 ${TYPE_COLORS[type].bar} ${isPrimary ? 'opacity-100' : 'opacity-50'}`}
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
              )
            })}
        </div>
      </div>

      {/* Main report sections 1-11 */}
      {primaryContent.sections.slice(0, 11).map((section) => (
        <SectionBlock key={section.title} section={section} />
      ))}

      {/* Dynamic section 12: secondary tendency */}
      <SectionBlock section={secondarySection} />

      {/* Remaining sections 13-14 */}
      {primaryContent.sections.slice(11).map((section) => (
        <SectionBlock key={section.title} section={section} />
      ))}

      {/* CTA */}
      <div className="py-10 text-center">
        <h2 className="mb-3 text-xl font-bold text-slate-900">{primaryContent.ctaSection.title}</h2>
        <div className="mx-auto mb-6 max-w-md">
          {primaryContent.ctaSection.description.split('\n\n').map((para, i) => (
            <p key={i} className="mb-2 text-sm leading-relaxed text-slate-500">{para}</p>
          ))}
        </div>
        <Link href="/booking" className="btn-primary block">
          {primaryContent.ctaSection.buttonText}
        </Link>
        {primaryContent.ctaSection.secondaryButton && (
          <p className="mt-3 text-sm text-slate-400">{primaryContent.ctaSection.secondaryButton}</p>
        )}
      </div>

      {/* Retake */}
      <div className="py-6 text-center space-x-3">
        <button onClick={onRetake} className="btn-secondary">
          重新测评
        </button>
        <button onClick={handleDownloadPDF} disabled={downloading} className="btn-primary">
          {downloading ? '生成中...' : '下载PDF报告'}
        </button>
      </div>
    </div>
  )
}
