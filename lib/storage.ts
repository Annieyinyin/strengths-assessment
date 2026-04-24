const STORAGE_KEY_ANSWERS = 'assessment_answers'
const STORAGE_KEY_PROGRESS = 'assessment_progress'
const STORAGE_KEY_INVITE = 'assessment_invite_code'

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

export function getInviteCode(): string {
  if (typeof window === 'undefined') return ''
  return localStorage.getItem(STORAGE_KEY_INVITE) || ''
}

export function setInviteCode(code: string): void {
  if (typeof window === 'undefined') return
  localStorage.setItem(STORAGE_KEY_INVITE, code)
}

const INVITE_API_BASE = 'https://annie-strengthcoach.online'

export async function verifyInviteCode(code: string): Promise<{ ok: boolean; error?: string }> {
  try {
    const resp = await fetch(`${INVITE_API_BASE}/api/verify-code`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ code }),
    })
    return await resp.json()
  } catch {
    return { ok: false, error: '网络错误，请重试' }
  }
}

export async function decrementInviteCode(code: string): Promise<void> {
  try {
    await fetch(`${INVITE_API_BASE}/api/decrement`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ code }),
    })
  } catch {}
}
