import React, { useEffect, useMemo, useState, useCallback } from 'react'
import {
  QUESTIONS, BY_N, DAYS, ALL_SESSIONS, EXAM_DATE, joinLines, SOURCE_LABEL,
  isMulti, sameAnswer, loadStore, saveStore, shuffle, todayDayId,
} from './lib.js'

/* =================================================================== */
export default function App() {
  const [store, setStore] = useState(loadStore)
  const [view, setView] = useState({ name: 'home' })

  useEffect(() => { saveStore(store) }, [store])
  useEffect(() => { window.scrollTo(0, 0) }, [view])

  const recordAnswer = useCallback((n, ok) => {
    setStore(s => {
      const prev = s.qa[n] || { seen: 0, ok: 0, ko: 0 }
      return { ...s, qa: { ...s.qa, [n]: { seen: prev.seen + 1, ok: prev.ok + (ok ? 1 : 0), ko: prev.ko + (ok ? 0 : 1), last: ok } } }
    })
  }, [])

  const recordRun = useCallback((runId, result) => {
    setStore(s => ({ ...s, runs: { ...s.runs, [runId]: [...(s.runs[runId] || []), result] } }))
  }, [])

  const toggleFlag = useCallback(n => {
    setStore(s => {
      const flags = { ...s.flags }
      if (flags[n]) delete flags[n]; else flags[n] = true
      return { ...s, flags }
    })
  }, [])

  const start = (opts) => setView({ name: 'quiz', key: Date.now(), ...opts })

  return (
    <div className="app">
      <TopBar onHome={() => setView({ name: 'home' })} view={view} />
      <main className="container">
        {view.name === 'home' && <Home store={store} start={start} go={setView} setStore={setStore} />}
        {view.name === 'quiz' && (
          <Quiz
            key={view.key}
            {...view}
            store={store}
            recordAnswer={recordAnswer}
            toggleFlag={toggleFlag}
            onFinish={(res) => { if (view.runId) recordRun(view.runId, res); setView({ name: 'result', res, from: view }) }}
            onQuit={() => setView({ name: 'home' })}
          />
        )}
        {view.name === 'result' && <Result res={view.res} from={view.from} start={start} go={setView} />}
        {view.name === 'bank' && <Bank store={store} toggleFlag={toggleFlag} start={start} />}
      </main>
      <footer className="foot">Contenu repris tel quel du PDF fourni · progression enregistrée dans ce navigateur</footer>
    </div>
  )
}

/* =================================================================== */
function TopBar({ onHome, view }) {
  return (
    <header className="topbar">
      <div className="container topbar-in">
        <button className="brand" onClick={onHome}>
          <span className="brand-mark">DF</span>
          <span>
            <strong>CIS · Data Foundations</strong>
            <small>CMDB & CSDM — plan de révision</small>
          </span>
        </button>
        {view.name !== 'home' && <button className="btn ghost" onClick={onHome}>← Accueil</button>}
      </div>
    </header>
  )
}

/* =================================================================== */
function Countdown() {
  const [now, setNow] = useState(new Date())
  useEffect(() => { const t = setInterval(() => setNow(new Date()), 30000); return () => clearInterval(t) }, [])
  const ms = EXAM_DATE - now
  if (ms <= 0) return <div className="countdown"><b>Jour J</b><span>Bonne chance !</span></div>
  const d = Math.floor(ms / 86400000), h = Math.floor(ms / 3600000) % 24
  return (
    <div className="countdown">
      <div><b>{d}</b><span>jours</span></div>
      <div><b>{h}</b><span>heures</span></div>
      <em>avant l'examen · ven. 11 déc.</em>
    </div>
  )
}

function bestOf(runs = []) {
  if (!runs.length) return null
  return runs.reduce((b, r) => (r.pct > b.pct ? r : b), runs[0])
}

function Home({ store, start, go, setStore }) {
  const today = todayDayId()
  const graded = QUESTIONS.filter(q => q.source !== 'dragdrop')
  const seen = Object.keys(store.qa).length
  const mastered = QUESTIONS.filter(q => store.qa[q.n]?.last === true).length
  const mistakes = QUESTIONS.filter(q => store.qa[q.n]?.last === false)
  const flagged = Object.keys(store.flags).map(Number)

  const exportData = () => {
    const blob = new Blob([JSON.stringify(store)], { type: 'application/json' })
    const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = 'cisdf-progression.json'; a.click()
  }
  const importData = (e) => {
    const f = e.target.files?.[0]; if (!f) return
    f.text().then(t => { try { setStore({ runs: {}, qa: {}, flags: {}, ...JSON.parse(t) }) } catch { /* fichier invalide ignoré */ } })
  }

  return (
    <>
      <section className="hero">
        <div>
          <p className="eyebrow">ServiceNow · CIS-DF</p>
          <h1>Trois jours, douze passages, {QUESTIONS.length} questions.</h1>
          <p className="lead">Chaque jour : un tiers le matin, un tiers à midi, un tiers l'après-midi, puis tout le bloc du jour le soir.</p>
          <div className="stats">
            <Stat v={seen} l="questions vues" />
            <Stat v={mastered} l="réussies au dernier essai" />
            <Stat v={mistakes.length} l="à retravailler" tone={mistakes.length ? 'warn' : ''} />
          </div>
        </div>
        <Countdown />
      </section>

      <section className="days">
        {DAYS.map(d => (
          <article key={d.id} className={`day ${today === d.id ? 'today' : ''}`}>
            <header>
              <span className="day-num">J{d.id}</span>
              <div>
                <h2>{d.label}</h2>
                <p>Questions {d.from} → {d.to}</p>
              </div>
              {today === d.id && <span className="pill">Aujourd'hui</span>}
            </header>
            <ul className="sessions">
              {d.sessions.map(s => {
                const runs = store.runs[s.id] || []
                const best = bestOf(runs)
                const doneCount = s.ns.filter(n => store.qa[n]).length
                return (
                  <li key={s.id} className={s.key === 'soir' ? 'evening' : ''}>
                    <button onClick={() => start({ ns: s.ns, title: `${d.label} · ${s.label}`, runId: s.id, mode: 'practice' })}>
                      <span className="s-icon">{s.icon}</span>
                      <span className="s-body">
                        <b>{s.label}</b>
                        <small>Q{s.from}–{s.to} · {s.ns.length} questions · {doneCount}/{s.ns.length} vues</small>
                      </span>
                      <span className="s-score">
                        {best ? <Score pct={best.pct} /> : <span className="todo">À faire</span>}
                        {runs.length > 0 && <small>{runs.length} passage{runs.length > 1 ? 's' : ''}</small>}
                      </span>
                    </button>
                  </li>
                )
              })}
            </ul>
          </article>
        ))}
      </section>

      <section className="extras">
        <button className="extra" disabled={!mistakes.length}
          onClick={() => start({ ns: mistakes.map(q => q.n), title: 'Mes erreurs', mode: 'practice', runId: null })}>
          <span>🔁</span><b>Revoir mes erreurs</b><small>{mistakes.length} question{mistakes.length > 1 ? 's' : ''} ratée{mistakes.length > 1 ? 's' : ''} au dernier essai</small>
        </button>
        <button className="extra" disabled={!flagged.length}
          onClick={() => start({ ns: flagged.sort((a, b) => a - b), title: 'Questions marquées', mode: 'practice', runId: null })}>
          <span>🔖</span><b>Questions marquées</b><small>{flagged.length} marquée{flagged.length > 1 ? 's' : ''} pour révision</small>
        </button>
        <button className="extra"
          onClick={() => start({ ns: shuffle(graded.map(q => q.n)).slice(0, 60), title: 'Examen blanc', mode: 'exam', runId: 'exam', minutes: 90 })}>
          <span>⏱️</span><b>Examen blanc</b><small>60 questions tirées au hasard · 90 min · correction à la fin</small>
        </button>
        <button className="extra"
          onClick={() => start({ ns: QUESTIONS.filter(q => q.suspect).map(q => q.n), title: 'Questions suspectes', mode: 'practice', runId: null })}>
          <span>⚠️</span><b>Questions suspectes</b><small>{QUESTIONS.filter(q => q.suspect).length} questions signalées : corrections douteuses, doublons contradictoires, défauts du PDF</small>
        </button>
        <button className="extra" onClick={() => go({ name: 'bank' })}>
          <span>📚</span><b>Corrigé complet</b><small>Rechercher une question, voir sa réponse et sa source</small>
        </button>
      </section>

      <section className="legend card">
        <h3>Comment la bonne réponse est déterminée</h3>
        <div className="legend-row">
          <SourceBadge source="rouge" /> <span>Marqueur rouge présent → il est prioritaire.</span>
        </div>
        <div className="legend-row">
          <SourceBadge source="noir" /> <span>Pas de rouge, marqueur noir présent → c'est lui qui compte.</span>
        </div>
        <div className="legend-row">
          <SourceBadge source="base" /> <span>Aucun marqueur → réponse imprimée dans le PDF.</span>
        </div>
        <div className="legend-row">
          <SourceBadge source="dragdrop" /> <span>Images du PDF avec les traits des correcteurs ; tu t'auto-évalues.</span>
        </div>
        <div className="io">
          <button className="btn ghost sm" onClick={exportData}>Exporter ma progression</button>
          <label className="btn ghost sm">Importer<input type="file" accept="application/json" hidden onChange={importData} /></label>
          <ConfirmBtn className="btn ghost sm danger" label="Réinitialiser" ask="Confirmer l'effacement ?" onConfirm={() => setStore({ runs: {}, qa: {}, flags: {} })} />
        </div>
      </section>
    </>
  )
}

function ConfirmBtn({ label, ask, onConfirm, className }) {
  const [armed, setArmed] = useState(false)
  useEffect(() => { if (!armed) return; const t = setTimeout(() => setArmed(false), 3000); return () => clearTimeout(t) }, [armed])
  return <button className={className + (armed ? ' armed' : '')} onClick={() => (armed ? onConfirm() : setArmed(true))}>{armed ? ask : label}</button>
}

function Stat({ v, l, tone = '' }) {
  return <div className={`stat ${tone}`}><b>{v}</b><span>{l}</span></div>
}
function Score({ pct }) {
  const tone = pct >= 80 ? 'good' : pct >= 65 ? 'mid' : 'low'
  return <span className={`score ${tone}`}>{pct}%</span>
}
function SourceBadge({ source }) {
  return <span className={`badge src-${source}`}>{SOURCE_LABEL[source]}</span>
}

/* =================================================================== */
function Quiz({ ns, title, mode, minutes, store, recordAnswer, toggleFlag, onFinish, onQuit }) {
  const [order, setOrder] = useState(ns)
  const [i, setI] = useState(0)
  const [sel, setSel] = useState(new Set())
  const [checked, setChecked] = useState(false)
  const [ddReveal, setDdReveal] = useState(false)
  const [log, setLog] = useState({}) // n -> {ok, sel}
  const [endAt] = useState(() => (minutes ? Date.now() + minutes * 60000 : null))
  const [now, setNow] = useState(Date.now())
  const exam = mode === 'exam'

  const q = BY_N[order[i]]
  const multi = isMulti(q)
  const isDD = q.source === 'dragdrop'
  const answeredCount = Object.keys(log).length

  useEffect(() => {
    if (!endAt) return
    const t = setInterval(() => setNow(Date.now()), 1000)
    return () => clearInterval(t)
  }, [endAt])

  const finish = useCallback((finalLog) => {
    const L = finalLog || log
    const graded = order.filter(n => L[n] !== undefined)
    const ok = graded.filter(n => L[n].ok).length
    const total = exam ? order.length : graded.length
    if (exam) order.forEach(n => { if (L[n]) recordAnswer(n, L[n].ok) })
    onFinish({
      date: new Date().toISOString(), ok, total, pct: total ? Math.round((ok / total) * 100) : 0,
      wrong: order.filter(n => L[n] && !L[n].ok), skipped: order.filter(n => !L[n]), log: L, title, mode,
    })
  }, [log, order, exam, onFinish, recordAnswer, title, mode])

  useEffect(() => { if (endAt && now >= endAt) finish() }, [now, endAt, finish])

  // restore selection when navigating in exam mode
  useEffect(() => {
    const prev = log[order[i]]
    setSel(new Set(prev?.sel || []))
    setChecked(!exam && !!prev)
    setDdReveal(!exam && !!prev)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [i])

  const toggle = (k) => {
    if (checked) return
    setSel(s => {
      const n = new Set(multi ? s : [])
      if (s.has(k) && multi) n.delete(k); else n.add(k)
      if (exam) {
        const arr = [...n]
        setLog(L => ({ ...L, [q.n]: { sel: arr, ok: sameAnswer(arr, q.answer) } }))
      }
      return n
    })
  }

  const validate = () => {
    if (!sel.size) return
    const ok = sameAnswer([...sel], q.answer)
    setChecked(true)
    setLog(L => ({ ...L, [q.n]: { sel: [...sel], ok } }))
    recordAnswer(q.n, ok)
  }

  const selfGrade = (ok) => {
    const L = { ...log, [q.n]: { sel: [], ok } }
    setLog(L)
    recordAnswer(q.n, ok)
    if (i < order.length - 1) setI(i + 1); else finish(L)
  }

  const next = () => { if (i < order.length - 1) setI(i + 1); else finish() }
  const prev = () => { if (i > 0) setI(i - 1) }

  // keyboard
  useEffect(() => {
    const h = (e) => {
      if (e.target.tagName === 'INPUT') return
      const k = e.key.toUpperCase()
      if (!isDD && /^[A-F]$/.test(k) && q.options.some(o => o.k === k)) toggle(k)
      else if (!isDD && /^[1-6]$/.test(k) && q.options[+k - 1]) toggle(q.options[+k - 1].k)
      else if (e.key === 'Enter') {
        if (exam) next()
        else if (isDD) { if (!ddReveal) setDdReveal(true) }
        else if (!checked) validate(); else next()
      } else if (e.key === 'ArrowRight' && (checked || exam)) next()
      else if (e.key === 'ArrowLeft') prev()
    }
    window.addEventListener('keydown', h)
    return () => window.removeEventListener('keydown', h)
  })

  const remaining = endAt ? Math.max(0, endAt - now) : null
  const mm = remaining !== null ? `${Math.floor(remaining / 60000)}:${String(Math.floor(remaining / 1000) % 60).padStart(2, '0')}` : null
  const okSoFar = Object.values(log).filter(x => x.ok).length

  return (
    <div className="quiz">
      <div className="quiz-head">
        <div>
          <p className="eyebrow">{exam ? 'Examen blanc' : 'Entraînement'}</p>
          <h2>{title}</h2>
        </div>
        <div className="quiz-meta">
          {mm && <span className={`timer ${remaining < 600000 ? 'hot' : ''}`}>⏱ {mm}</span>}
          {!exam && <span className="live">✔ {okSoFar} / {answeredCount}</span>}
          <ConfirmBtn className="btn ghost sm" label={exam ? 'Terminer' : 'Quitter'} ask={exam ? 'Confirmer la fin ?' : 'Confirmer ?'} onConfirm={() => (exam ? finish() : onQuit())} />
        </div>
      </div>

      <div className="progress"><div style={{ width: `${((i + 1) / order.length) * 100}%` }} /></div>
      <div className="progress-txt">
        <span>Question {i + 1} / {order.length}</span>
        {!exam && <button className="link" onClick={() => setOrder(o => { const s = shuffle(o.slice(i + 1)); return [...o.slice(0, i + 1), ...s] })}>Mélanger la suite</button>}
      </div>

      <article className="qcard card">
        <div className="q-top">
          <span className="q-num">Question {q.n}</span>
          {multi && !isDD && <span className="pill">{q.answer.length} réponses</span>}
          <button className={`flag ${store.flags[q.n] ? 'on' : ''}`} onClick={() => toggleFlag(q.n)} title="Marquer pour révision">
            {store.flags[q.n] ? '🔖 Marquée' : '🔖 Marquer'}
          </button>
        </div>
        <p className="stem">{joinLines(q.stem)}</p>

        {q.qimg.map(src => <img key={src} className="qimg" src={src} alt={`Illustration question ${q.n}`} />)}
        {q.refImg && (
          <div className="note">
            L'image de cette question est absente du PDF. Voici celle de la <b>question {q.refImg.n}</b>, qui a le même énoncé :
            <img className="qimg" src={q.refImg.src} alt={`Tableau de la question ${q.refImg.n}`} />
          </div>
        )}

        {!isDD && (
          <ul className="opts">
            {q.options.map(o => {
              const picked = sel.has(o.k)
              const correct = q.answer.includes(o.k)
              let cls = picked ? 'picked' : ''
              if (checked) cls = correct ? (picked ? 'right' : 'missed') : (picked ? 'wrong' : 'dim')
              return (
                <li key={o.k}>
                  <button className={`opt ${cls}`} onClick={() => toggle(o.k)}>
                    <span className={`box ${multi ? 'sq' : ''}`}>{o.k}</span>
                    <span className="opt-txt">{joinLines(o.text)}</span>
                    {checked && correct && <span className="tag">bonne réponse</span>}
                  </button>
                </li>
              )
            })}
          </ul>
        )}

        {!isDD && checked && <Explain q={q} ok={sameAnswer([...sel], q.answer)} />}

        {isDD && (
          <div className="dd">
            {!ddReveal ? (
              <div className="dd-ask">
                <p>Fais l'association de tête (ou sur papier), puis affiche la correction.</p>
                <button className="btn primary" onClick={() => setDdReveal(true)}>Afficher la correction</button>
              </div>
            ) : (
              <>
                <DDLegend q={q} />
                {q.aimg.map(src => <img key={src} className="qimg" src={src} alt={`Réponse question ${q.n}`} />)}
                <Notes q={q} />
                {!log[q.n] && (
                  <div className="self">
                    <span>Ton association était-elle juste ?</span>
                    <button className="btn good" onClick={() => selfGrade(true)}>Oui, juste</button>
                    <button className="btn bad" onClick={() => selfGrade(false)}>Non, à revoir</button>
                  </div>
                )}
              </>
            )}
          </div>
        )}
      </article>

      <div className="nav">
        <button className="btn ghost" onClick={prev} disabled={i === 0}>← Précédente</button>
        {exam ? (
          <button className="btn primary" onClick={next}>{i < order.length - 1 ? 'Suivante →' : 'Terminer l\'examen'}</button>
        ) : isDD ? (
          log[q.n] ? <button className="btn primary" onClick={next}>{i < order.length - 1 ? 'Suivante →' : 'Voir le résultat'}</button> : <span />
        ) : !checked ? (
          <button className="btn primary" onClick={validate} disabled={!sel.size}>Valider</button>
        ) : (
          <button className="btn primary" onClick={next}>{i < order.length - 1 ? 'Suivante →' : 'Voir le résultat'}</button>
        )}
      </div>
      <p className="kbd-hint">Raccourcis : A–E ou 1–5 pour choisir · Entrée pour valider / continuer · ← → pour naviguer</p>

      {exam && (
        <div className="grid-nav">
          {order.map((n, k) => (
            <button key={n} className={`${k === i ? 'cur' : ''} ${log[n] ? 'done' : ''}`} onClick={() => setI(k)}>{k + 1}</button>
          ))}
        </div>
      )}
    </div>
  )
}

function Explain({ q, ok }) {
  const changed = q.printed && q.answer !== q.printed
  return (
    <div className={`explain ${ok ? 'ok' : 'ko'}`}>
      <div className="explain-top">
        <strong>{ok ? '✅ Bonne réponse' : '❌ Pas tout à fait'}</strong>
        <span>Réponse : <b className="ans">{q.answer.split('').join(', ')}</b></span>
        <SourceBadge source={q.source} />
      </div>
      <div className="trail">
        <span>Imprimé : <b>{q.printed}</b></span>
        <span className={q.black ? 'on-n' : 'off'}>Noir : <b>{q.black || '—'}</b></span>
        <span className={q.red ? 'on-r' : 'off'}>Rouge : <b>{q.red || '—'}</b></span>
        {changed && <span className="chg">La correction remplace la réponse imprimée</span>}
      </div>
      {q.dupConflict && <DupNote q={q} />}
      <Notes q={q} />
    </div>
  )
}

const NOTE_LABEL = { doubt: 'Correction douteuse (doc ServiceNow)', marker: 'Marqueurs inhabituels', pdf: 'Défaut du PDF' }
function Notes({ q }) {
  if (!q.notes?.length) return null
  return (
    <div className="notes">
      {q.notes.map((n, k) => (
        <div key={k} className={`note-item n-${n.kind}`}>
          <b>{NOTE_LABEL[n.kind]}</b>
          <span>{n.text}</span>
          {n.link && <a href={n.link} target="_blank" rel="noreferrer">Voir la doc ServiceNow ↗</a>}
        </div>
      ))}
    </div>
  )
}

function DupNote({ q }) {
  const other = BY_N[q.dupConflict]
  return (
    <div className="dup">
      ⚠️ Cette question existe aussi en <b>Q{other.n}</b> avec une autre réponse retenue
      (<b>{other.answer.split('').map(k => joinLines(other.options.find(o => o.k === k).text).replace(/^[A-F]\. /, '')).join(' + ')}</b>, source : {SOURCE_LABEL[other.source].toLowerCase()}).
      Chaque version garde sa propre correction, comme dans le PDF.
    </div>
  )
}

function DDLegend({ q }) {
  return (
    <div className="dd-legend">
      <p><b>Lecture de la correction (page {q.page} du PDF)</b> — marqueurs présents : <span className="badge src-dragdrop">{q.ddMarks}</span></p>
      <ul>
        <li><i className="sw red" /> Traits rouges épais à la main : dernière correction, <b>prioritaire</b>.</li>
        <li><i className="sw black" /> Traits noirs à la main : correction, prise en compte s'il n'y a pas de rouge.</li>
        <li><i className="sw thin" /> Fins traits rouges dans l'encadré « Answer » : réponse imprimée d'origine.</li>
      </ul>
      <p className="muted">Les traits à la main apparaissent sur l'image de la question (au-dessus) et/ou sur l'image de réponse (ci-dessous).</p>
    </div>
  )
}

/* =================================================================== */
function Result({ res, from, start, go }) {
  const graded = res.total
  return (
    <div className="result">
      <div className="card result-top">
        <p className="eyebrow">{res.mode === 'exam' ? 'Examen blanc terminé' : 'Session terminée'}</p>
        <h2>{res.title}</h2>
        <div className={`big-score ${res.pct >= 80 ? 'good' : res.pct >= 65 ? 'mid' : 'low'}`}>{res.pct}%</div>
        <p>{res.ok} bonne{res.ok > 1 ? 's' : ''} réponse{res.ok > 1 ? 's' : ''} sur {graded}{res.skipped.length ? ` · ${res.skipped.length} sans réponse` : ''}</p>
        <div className="row">
          <button className="btn primary" onClick={() => start({ ...from, key: Date.now() })}>Refaire cette session</button>
          {res.wrong.length > 0 && <button className="btn" onClick={() => start({ ns: res.wrong, title: `${res.title} · erreurs`, mode: 'practice', runId: null })}>Refaire mes {res.wrong.length} erreur{res.wrong.length > 1 ? 's' : ''}</button>}
          <button className="btn ghost" onClick={() => go({ name: 'home' })}>Accueil</button>
        </div>
      </div>
      {(res.wrong.length > 0 || res.skipped.length > 0) && (
        <div className="card">
          <h3>À revoir</h3>
          <div className="review">
            {[...res.wrong, ...res.skipped].map(n => <ReviewItem key={n} q={BY_N[n]} sel={res.log[n]?.sel} />)}
          </div>
        </div>
      )}
    </div>
  )
}

function ReviewItem({ q, sel }) {
  const isDD = q.source === 'dragdrop'
  return (
    <div className="ri">
      <div className="ri-head"><b>Q{q.n}</b><SourceBadge source={q.source} />{!isDD && <span>Ta réponse : <b>{sel?.length ? [...sel].sort().join(', ') : '—'}</b> · Bonne : <b className="ans">{q.answer.split('').join(', ')}</b></span>}</div>
      <p className="stem sm">{joinLines(q.stem)}</p>
      {!isDD && (
        <ul className="mini-opts">
          {q.options.filter(o => q.answer.includes(o.k)).map(o => <li key={o.k}><b>{o.k}.</b> {joinLines(o.text)}</li>)}
        </ul>
      )}
    </div>
  )
}

/* =================================================================== */
function Bank({ store, toggleFlag, start }) {
  const [term, setTerm] = useState('')
  const [src, setSrc] = useState('all')
  const [open, setOpen] = useState(null)
  const list = useMemo(() => {
    const t = term.trim().toLowerCase()
    return QUESTIONS.filter(q => {
      if (src === 'suspect') { if (!q.suspect) return false } else if (src !== 'all' && q.source !== src) return false
      if (src === 'changed' ) return true
      if (!t) return true
      if (String(q.n) === t) return true
      const hay = (q.stem.join(' ') + ' ' + q.options.map(o => o.text.join(' ')).join(' ')).toLowerCase()
      return hay.includes(t)
    })
  }, [term, src])
  const counts = useMemo(() => QUESTIONS.reduce((a, q) => ({ ...a, [q.source]: (a[q.source] || 0) + 1 }), {}), [])

  return (
    <div className="bank">
      <div className="bank-head">
        <div>
          <p className="eyebrow">Corrigé complet</p>
          <h2>{list.length} question{list.length > 1 ? 's' : ''}</h2>
        </div>
        <input className="search" placeholder="Rechercher un mot ou un numéro…" value={term} onChange={e => setTerm(e.target.value)} />
      </div>
      <div className="filters">
        {[['all', `Toutes (${QUESTIONS.length})`], ['rouge', `Rouge (${counts.rouge})`], ['noir', `Noir (${counts.noir})`], ['base', `Imprimée (${counts.base})`], ['dragdrop', `Drag & Drop (${counts.dragdrop})`], ['suspect', `⚠️ Suspectes (${QUESTIONS.filter(q => q.suspect).length})`]].map(([k, l]) => (
          <button key={k} className={`chip ${src === k ? 'on' : ''}`} onClick={() => setSrc(k)}>{l}</button>
        ))}
        <button className="btn sm" onClick={() => start({ ns: list.map(q => q.n), title: 'Sélection du corrigé', mode: 'practice', runId: null })} disabled={!list.length}>S'entraîner sur cette liste</button>
      </div>
      <div className="bank-list">
        {list.map(q => {
          const isDD = q.source === 'dragdrop'
          const qa = store.qa[q.n]
          return (
            <div key={q.n} className={`bi card ${open === q.n ? 'open' : ''}`}>
              <button className="bi-head" onClick={() => setOpen(open === q.n ? null : q.n)}>
                <b>Q{q.n}</b>
                <span className="bi-stem">{joinLines(q.stem)}</span>
                <span className="bi-right">
                  {qa && <span className={`dot ${qa.last ? 'g' : 'r'}`} title={qa.last ? 'Réussie au dernier essai' : 'Ratée au dernier essai'} />}
                  {q.suspect && <span title="Question signalée">⚠️</span>}
                  {!isDD && <b className="ans">{q.answer}</b>}
                  <SourceBadge source={q.source} />
                </span>
              </button>
              {open === q.n && (
                <div className="bi-body">
                  <p className="stem">{joinLines(q.stem)}</p>
                  {q.qimg.map(s => <img key={s} className="qimg" src={s} alt="" />)}
                  {q.refImg && <div className="note">Image absente du PDF — tableau de la question {q.refImg.n} : <img className="qimg" src={q.refImg.src} alt="" /></div>}
                  {!isDD ? (
                    <>
                      <ul className="opts static">
                        {q.options.map(o => (
                          <li key={o.k}><div className={`opt ${q.answer.includes(o.k) ? 'right' : 'dim'}`}><span className={`box ${isMulti(q) ? 'sq' : ''}`}>{o.k}</span><span className="opt-txt">{joinLines(o.text)}</span></div></li>
                        ))}
                      </ul>
                      <div className="trail">
                        <span>Imprimé : <b>{q.printed}</b></span>
                        <span className={q.black ? 'on-n' : 'off'}>Noir : <b>{q.black || '—'}</b></span>
                        <span className={q.red ? 'on-r' : 'off'}>Rouge : <b>{q.red || '—'}</b></span>
                        <span>→ Retenue : <b className="ans">{q.answer}</b></span>
                      </div>
                      {q.dupConflict && <DupNote q={q} />}
                      <Notes q={q} />
                    </>
                  ) : (
                    <>
                      <DDLegend q={q} />
                      {q.aimg.map(s => <img key={s} className="qimg" src={s} alt="" />)}
                      <Notes q={q} />
                    </>
                  )}
                  <button className={`flag ${store.flags[q.n] ? 'on' : ''}`} onClick={() => toggleFlag(q.n)}>{store.flags[q.n] ? '🔖 Marquée' : '🔖 Marquer pour révision'}</button>
                </div>
              )}
            </div>
          )
        })}
      </div>
    </div>
  )
}
