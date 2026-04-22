import { AnswerOption, ResultType, AssessmentResult } from '@/types'
import { getResultContent } from '@/data/results'

// A → 优势隐身型, B → 优势过载型, C → 优势错位型, D → 优势孤岛型
const OPTION_TO_TYPE: Record<AnswerOption, ResultType> = {
  A: 'hidden',
  B: 'overload',
  C: 'misaligned',
  D: 'isolated',
}

// Tie-breaker priority: when two or more types have equal scores, this order determines ranking.
// Rationale: for I-type deep thinkers, "hidden" (隐身) is the most common and least self-visible
// blind spot, so it surfaces first. "misaligned" is the second-most subtle, followed by "overload"
// (more self-apparent), and "isolated" (most externally visible).
const TIE_BREAKER: ResultType[] = ['hidden', 'misaligned', 'overload', 'isolated']

function resolveTie(types: ResultType[]): ResultType {
  return TIE_BREAKER.find((t) => types.includes(t))!
}

export function calculateResults(answers: Record<number, AnswerOption>): AssessmentResult {
  const scores: Record<ResultType, number> = {
    hidden: 0,
    overload: 0,
    misaligned: 0,
    isolated: 0,
  }

  for (const answer of Object.values(answers)) {
    scores[OPTION_TO_TYPE[answer]] += 2
  }

  // Group types by score, sorted descending
  const scoreGroups = (Object.entries(scores) as [ResultType, number][])
    .sort((a, b) => b[1] - a[1])

  let primary: ResultType
  let secondary: ResultType

  // Resolve primary (handle tie at rank 1)
  const topScore = scoreGroups[0][1]
  const topTied = scoreGroups.filter(([, s]) => s === topScore).map(([t]) => t)
  primary = topTied.length > 1 ? resolveTie(topTied) : topTied[0]

  // Resolve secondary (handle tie at rank 2)
  const secondScore = scoreGroups.find(([t]) => t !== primary)?.[1] ?? 0
  const secondTied = scoreGroups
    .filter(([t, s]) => t !== primary && s === secondScore)
    .map(([t]) => t)
  secondary = secondTied.length > 1 ? resolveTie(secondTied) : secondTied[0]

  return {
    primary,
    secondary,
    scores,
    primaryContent: getResultContent(primary),
    secondaryContent: getResultContent(secondary),
  }
}

export function getMaxScore(): number {
  return 32 // 16 questions × 2 points max per type if all answers were the same
}
