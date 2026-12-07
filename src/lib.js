import RAW from './data/questions.json'

export const QUESTIONS = RAW
export const BY_N = Object.fromEntries(RAW.map(q => [q.n, q]))

export const EXAM_DATE = new Date('2026-12-11T09:00:00')

const range = (a, b) => Array.from({ length: b - a + 1 }, (_, i) => a + i)

const SLOTS = [
  { key: 'matin', label: 'Matin', icon: '🌅' },
  { key: 'midi', label: 'Midi', icon: '☀️' },
  { key: 'aprem', label: 'Après-midi', icon: '🌤️' },
  { key: 'soir', label: 'Soir · passage complet', icon: '🌙' },
]

const DAY_DEFS = [
  { id: 1, date: '2026-12-08', label: 'Mardi 8 décembre', parts: [[1, 33], [34, 66], [67, 99]] },
  { id: 2, date: '2026-12-09', label: 'Mercredi 9 décembre', parts: [[100, 132], [133, 165], [166, 198]] },
  { id: 3, date: '2026-12-10', label: 'Jeudi 10 décembre', parts: [[199, 230], [231, 263], [264, 296]] },
]

export const DAYS = DAY_DEFS.map(d => {
  const all = [d.parts[0][0], d.parts[2][1]]
  const sessions = [...d.parts, all].map((p, i) => ({
    id: `j${d.id}-${SLOTS[i].key}`,
    day: d.id,
    ...SLOTS[i],
    from: p[0],
    to: p[1],
    ns: range(p[0], p[1]),
  }))
  return { ...d, from: all[0], to: all[1], sessions }
})

export const ALL_SESSIONS = Object.fromEntries(DAYS.flatMap(d => d.sessions.map(s => [s.id, s])))

/** Joins the PDF's wrapped lines without altering their characters.
 *  A line break is kept when the next line starts a numbered step or a new sentence after a sentence end. */
export function joinLines(lines) {
  let out = ''
  lines.forEach((l, i) => {
    if (i === 0) { out = l; return }
    const prev = lines[i - 1]
    const keepBreak = /^\d+\.\s/.test(l) || (/[.?:]$/.test(prev.trim()) && /^[A-Z]/.test(l))
    out += (keepBreak ? '\n' : ' ') + l
  })
  return out
}

export const SOURCE_LABEL = {
  base: 'Réponse imprimée',
  noir: 'Marqueur noir',
  rouge: 'Marqueur rouge',
  dragdrop: 'Drag & Drop',
}

export function isMulti(q) {
  return q.answer && q.answer.length > 1
}

export function sameAnswer(sel, ans) {
  return [...sel].sort().join('') === ans
}

/* ---------- storage ---------- */
const KEY = 'cisdf-prep-v1'
const EMPTY = { runs: {}, qa: {}, flags: {} }

export function loadStore() {
  try {
    const raw = localStorage.getItem(KEY)
    if (!raw) return structuredClone(EMPTY)
    return { ...structuredClone(EMPTY), ...JSON.parse(raw) }
  } catch {
    return structuredClone(EMPTY)
  }
}
export function saveStore(s) {
  try { localStorage.setItem(KEY, JSON.stringify(s)) } catch { /* ignore */ }
}

export function shuffle(arr) {
  const a = [...arr]
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]]
  }
  return a
}

export function daysLeft(now = new Date()) {
  const ms = EXAM_DATE - now
  return ms
}

export function todayDayId(now = new Date()) {
  const iso = now.toLocaleDateString('sv-SE')
  const d = DAYS.find(x => x.date === iso)
  return d ? d.id : null
}
