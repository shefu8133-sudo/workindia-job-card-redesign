import { useCallback, useEffect, useMemo, useState } from 'react'
import { MapPin, Search, RotateCcw, Sun, Moon } from 'lucide-react'
import { jobs, t, fmtHour, type Job, type Lang } from './data'
import { JobCard, type JobStatus } from './components/JobCard'
import { AfterCallSheet, BeforeCallSheet, CallingScreen, WhatsAppSheet } from './components/Sheets'

type Active =
  | { job: Job; mode: 'before' | 'calling' | 'after' | 'wa' }
  | null

export default function App() {
  const [lang, setLang] = useState<Lang>('en')
  const [hour, setHour] = useState(14)
  const [womenOnly, setWomenOnly] = useState(false)
  const [query, setQuery] = useState('')
  const [skipSheet, setSkipSheet] = useState(false)
  const [status, setStatus] = useState<Record<string, JobStatus>>({})
  const [active, setActive] = useState<Active>(null)
  const [toast, setToast] = useState<string | null>(null)

  const L = (b: { en: string; hi: string }) => b[lang]

  useEffect(() => {
    if (!toast) return
    const id = setTimeout(() => setToast(null), 2600)
    return () => clearTimeout(id)
  }, [toast])

  useEffect(() => {
    document.documentElement.lang = lang === 'hi' ? 'hi' : 'en'
  }, [lang])

  const list = useMemo(() => {
    const q = query.trim().toLowerCase()
    return jobs.filter((j) => {
      if (womenOnly && j.gender === 'men') return false
      if (!q) return true
      return [j.title.en, j.title.hi, j.company, j.area.en, j.city.en].some((s) => s.toLowerCase().includes(q))
    })
  }, [womenOnly, query])

  const patch = (id: string, p: Partial<JobStatus> | null) =>
    setStatus((s) => ({ ...s, [id]: p === null ? {} : { ...s[id], ...p } }))

  const close = useCallback(() => setActive(null), [])

  const reset = () => {
    setStatus({}); setSkipSheet(false); setWomenOnly(false); setQuery(''); setActive(null); setHour(14)
  }

  return (
    <div className="min-h-full">
      {/* Concept + demo controls */}
      <div className="bg-[#14182b] text-white">
        <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-2 px-4 py-2 text-xs">
          <span className="text-white/70">{L(t.concept)}</span>
          <div className="flex items-center gap-2">
            <span className="text-white/50">{L(t.demoTime)}:</span>
            <div className="flex overflow-hidden rounded-full border border-white/20">
              {[14, 21].map((h) => (
                <button
                  key={h}
                  onClick={() => setHour(h)}
                  aria-pressed={hour === h}
                  className={`flex items-center gap-1 px-2.5 py-1 ${hour === h ? 'bg-white text-ink' : 'text-white/80 hover:bg-white/10'}`}
                >
                  {h === 14 ? <Sun size={12} /> : <Moon size={12} />} {fmtHour(h, lang)}
                </button>
              ))}
            </div>
            <button onClick={reset} className="flex items-center gap-1 rounded-full px-2 py-1 text-white/80 hover:bg-white/10">
              <RotateCcw size={12} /> {L(t.reset)}
            </button>
          </div>
        </div>
      </div>

      {/* App header */}
      <header className="bg-brand text-white">
        <div className="mx-auto max-w-5xl px-4 pb-4 pt-3">
          <div className="flex items-center justify-between">
            <span className="text-xl font-semibold tracking-tight">WorkIndia</span>
            <div className="flex overflow-hidden rounded-full bg-white/15 p-0.5 text-sm" role="group" aria-label="Language">
              {(['en', 'hi'] as const).map((l) => (
                <button
                  key={l}
                  onClick={() => setLang(l)}
                  aria-pressed={lang === l}
                  className={`rounded-full px-3 py-1 font-semibold ${lang === l ? 'bg-white text-brand' : 'text-white/90'}`}
                >
                  {l === 'en' ? 'EN' : 'हिं'}
                </button>
              ))}
            </div>
          </div>
          <p className="mt-2 flex items-center gap-1 text-sm text-white/85">
            <MapPin size={14} /> {L(t.jobsNear)}
          </p>
          <label className="mt-3 flex h-12 items-center gap-2 rounded-xl bg-white px-3 text-ink">
            <Search size={18} className="text-muted" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={L(t.search)}
              className="h-full flex-1 bg-transparent text-base outline-none placeholder:text-muted"
            />
          </label>
        </div>
      </header>

      {/* Filter row */}
      <div className="sticky top-0 z-10 border-b border-line bg-[#f4f5f9]/95 backdrop-blur">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-2.5">
          <button
            onClick={() => setWomenOnly((v) => !v)}
            aria-pressed={womenOnly}
            className={`inline-flex h-9 items-center gap-2 rounded-full border px-3 text-sm font-semibold ${
              womenOnly ? 'border-brand bg-brand text-white' : 'border-line bg-white text-ink'
            }`}
          >
            <span className={`relative h-4 w-7 rounded-full transition ${womenOnly ? 'bg-white/40' : 'bg-[#d5d8e2]'}`}>
              <span className={`absolute top-0.5 h-3 w-3 rounded-full bg-white shadow transition-all ${womenOnly ? 'left-3.5' : 'left-0.5'}`} />
            </span>
            {L(t.womenOnly)}
          </button>
          <span className="text-sm text-muted">
            {list.length} {L(t.showing)}
          </span>
        </div>
      </div>

      {/* Job list */}
      <main className="mx-auto grid max-w-5xl gap-3 px-4 py-4 pb-16 lg:grid-cols-2">
        {list.map((job) => (
          <JobCard
            key={job.id}
            job={job}
            lang={lang}
            hour={hour}
            status={status[job.id] ?? {}}
            onCall={() => setActive({ job, mode: skipSheet ? 'calling' : 'before' })}
            onRemind={() => setToast(`${L(t.willRemind)} ${fmtHour(job.callFrom, lang)}`)}
            onWhatsApp={() => setActive({ job, mode: 'wa' })}
            onUndo={() => patch(job.id, null)}
          />
        ))}
      </main>

      {active?.mode === 'before' && (
        <BeforeCallSheet
          job={active.job}
          lang={lang}
          onClose={close}
          onCallNow={(dontShow) => {
            if (dontShow) setSkipSheet(true)
            setActive({ job: active.job, mode: 'calling' })
          }}
        />
      )}
      {active?.mode === 'calling' && (
        <CallingScreen job={active.job} lang={lang} onEnd={() => setActive({ job: active.job, mode: 'after' })} />
      )}
      {active?.mode === 'after' && (
        <AfterCallSheet
          job={active.job}
          lang={lang}
          onClose={close}
          onInterview={(when) => { patch(active.job.id, { interview: when }); setToast(L(t.saved)); close() }}
          onReport={() => { patch(active.job.id, { reported: true }); close() }}
          onNotForMe={() => { patch(active.job.id, { hidden: true }); close() }}
          onWhatsAppSent={() => { setToast(L(t.waSent)); close() }}
          onRemind={() => { setToast(`${L(t.willRemind)} ${fmtHour(Math.min(hour + 1, 23), lang)}`); close() }}
        />
      )}
      {active?.mode === 'wa' && (
        <WhatsAppSheet job={active.job} lang={lang} onClose={close} onSend={() => { setToast(L(t.waSent)); close() }} />
      )}

      {toast && (
        <div role="status" className="anim-toast fixed bottom-6 left-1/2 z-[60] w-max max-w-[90vw] -translate-x-1/2 rounded-xl bg-ink px-4 py-3 text-sm font-medium text-white shadow-xl">
          {toast}
        </div>
      )}
    </div>
  )
}
