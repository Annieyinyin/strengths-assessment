const STORAGE_KEY_ANSWERS = 'assessment_answers'
const STORAGE_KEY_PROGRESS = 'assessment_progress'

export function saveAnswers(answers: Record<number, string>): void {
  if (typeof window === 'undefined') return
  localStorage.setItem(STORAGE_KEY_ANSWERS, JSON.stringify(answers))
}

export function loadAnswers(): Record<number, string> {
  if (typeof window === 'undefined') return {}
  const data = localStorage.getItem(STORAGE_KEY_ANSWERS)
  return data ? JSON.parse(data) : {}
}

export function saveProgress(currentIndex: number): void {
  if (typeof window === 'undefined') return
  localStorage.setItem(STORAGE_KEY_PROGRESS, String(currentIndex))
}

export function loadProgress(): number {
  if (typeof window === 'undefined') return 0
  const data = localStorage.getItem(STORAGE_KEY_PROGRESS)
  return data ? parseInt(data, 10) : 0
}

export function clearAssessment(): void {
  if (typeof window === 'undefined') return
  localStorage.removeItem(STORAGE_KEY_ANSWERS)
  localStorage.removeItem(STORAGE_KEY_PROGRESS)
}

export function hasCompletedAssessment(): boolean {
  if (typeof window === 'undefined') return false
  const answers = loadAnswers()
  return Object.keys(answers).length >= 16
}
