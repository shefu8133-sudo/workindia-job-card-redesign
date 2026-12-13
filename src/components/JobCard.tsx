import { BadgeCheck, Bus, CalendarCheck, Clock, MapPin, Moon, Phone, ShieldCheck, BellRing } from 'lucide-react'
import { fmtHour, fmtPay, t, type Job, type Lang } from '../data'
import { WhatsAppIcon } from './WhatsAppIcon'

export type JobStatus = { interview?: string; reported?: boolean; hidden?: boolean }

type Props = {
  job: Job
  lang: Lang
  hour: number
  status: JobStatus
  onCall: () => void
  onRemind: () => void
  onWhatsApp: () => void
  onUndo: () => void
}

export function isCallOpen(job: Job, hour: number) {
  return hour >= job.callFrom && hour < job.callTo
}

export function JobCard({ job, lang, hour, status, onCall, onRemind, onWhatsApp, onUndo }: Props) {
  const L = (b: { en: string; hi: string }) => b[lang]
  const open = isCallOpen(job, hour)

  if (status.hidden || status.reported) {
    return (
      <article className="flex items-center justify-between rounded-2xl border border-dashed border-line bg-white/60 px-4 py-3 text-sm text-muted">
        <span>
          {L(job.title)} · {status.reported ? L(t.reported) : L(t.hidden)}
        </span>
        <button onClick={onUndo} className="rounded-lg px-3 py-2 font-semibold text-brand hover:bg-brand-soft">
          {L(t.undo)}
        </button>
      </article>
    )
  }

  const chips: { icon?: React.ReactNode; label: string; tone: 'neutral' | 'warn' | 'good' }[] = []
  if (job.gender === 'men') chips.push({ label: L(t.menOnly), tone: 'warn' })
  else chips.push({ label: L(t.womenWelcome), tone: 'good' })
  if (job.nightShift) chips.push({ icon: <Moon size={13} />, label: L(t.night), tone: 'warn' })
  chips.push({ label: job.english === 'none' ? L(t.noEnglish) : L(t.basicEnglish), tone: 'neutral' })
  chips.push({ label: L(job.experience), tone: 'neutral' })

  return (
    <article
      className={`rounded-2xl border bg-white p-4 shadow-[0_1px_2px_rgba(20,25,60,.06)] transition ${
        job.filled ? 'border-line opacity-60' : 'border-line'
      }`}
      aria-label={L(job.title)}
    >
      {/* Line 1: pay first, then title */}
      <div>
        <div className="min-w-0">
          <p className="whitespace-nowrap text-[22px] font-bold leading-tight tracking-tight">
            {fmtPay(job.payMin)}
            {job.payMax && <span>–{fmtPay(job.payMax).slice(1)}</span>}
            <span className="text-sm font-medium text-muted">{L(t.perMonth)}</span>
          </p>
          {job.incentives && <p className="text-xs font-semibold text-call">{L(t.incentives)}</p>}
          <h3 className="mt-1 text-base font-semibold text-brand">
            {L(job.title)} <span className="font-normal text-muted">· {job.company}</span>
          </h3>
        </div>
      </div>

      {/* Line 2: where and when */}
      <ul className="mt-3 space-y-1.5 text-sm">
        <li className="flex items-center gap-2">
          <MapPin size={16} className="shrink-0 text-muted" />
          <span>
            {L(job.area)}, {L(job.city)}
          </span>
        </li>
        <li className="flex items-center gap-2">
          <Bus size={16} className="shrink-0 text-muted" />
          <span>
            <b className="font-semibold">{job.distanceKm} km</b> · {L(job.travel)}
          </span>
        </li>
        <li className="flex items-center gap-2">
          <Clock size={16} className="shrink-0 text-muted" />
          {job.shift ? <span>{L(job.shift)}</span> : <span className="text-warn">{L(t.shiftAsk)}</span>}
        </li>
      </ul>

      {/* Chips: only what decides fit */}
      <div className="mt-3 flex flex-wrap gap-1.5">
        {chips.map((c) => (
          <span
            key={c.label}
            className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-medium ${
              c.tone === 'warn' ? 'bg-warn-soft text-warn' : c.tone === 'good' ? 'bg-[#e8f6ee] text-call-dark' : 'bg-[#f1f2f6] text-muted'
            }`}
          >
            {c.icon}
            {c.label}
          </span>
        ))}
      </div>

      {/* Trust + availability */}
      {!job.filled && (
        <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1 border-t border-line pt-3 text-xs">
          {job.verified && (
            <span className="inline-flex items-center gap-1 font-semibold text-brand">
              <BadgeCheck size={14} /> {L(t.verified)}
            </span>
          )}
          <span className="inline-flex items-center gap-1 font-semibold text-call-dark">
            <ShieldCheck size={14} /> {L(t.noFees)}
          </span>
          {open ? (
            <span className="inline-flex items-center gap-1.5 font-semibold text-call-dark">
              <span className="h-2 w-2 rounded-full bg-call" /> {L(t.hrNow)}
            </span>
          ) : (
            <span className="inline-flex items-center gap-1.5 font-medium text-muted">
              <span className="h-2 w-2 rounded-full bg-[#c3c6d1]" /> {L(t.callsOpen)} {fmtHour(job.callFrom, lang)}–{fmtHour(job.callTo, lang)}
            </span>
          )}
        </div>
      )}

      {/* One main action */}
      {job.filled ? (
        <p className="mt-3 rounded-xl bg-[#f1f2f6] py-3 text-center text-sm font-semibold text-muted">{L(t.filled)}</p>
      ) : status.interview ? (
        <p className="mt-3 flex items-center justify-center gap-2 rounded-xl bg-[#e8f6ee] py-3 text-sm font-semibold text-call-dark">
          <CalendarCheck size={18} /> {L(t.interviewOn)}: {status.interview}
        </p>
      ) : (
        <div className="mt-3 flex gap-2">
          {open ? (
            <button
              onClick={onCall}
              className="flex h-12 flex-1 items-center justify-center gap-2 rounded-xl bg-call text-base font-semibold text-white hover:bg-call-dark active:scale-[.98]"
            >
              <Phone size={18} /> {L(t.call)}
            </button>
          ) : (
            <button
              onClick={onRemind}
              className="flex h-12 flex-1 items-center justify-center gap-2 rounded-xl border-2 border-brand text-base font-semibold text-brand hover:bg-brand-soft active:scale-[.98]"
            >
              <BellRing size={18} /> {L(t.remind)} {fmtHour(job.callFrom, lang)}
            </button>
          )}
          <button
            onClick={onWhatsApp}
            aria-label={L(t.whatsapp)}
            title={L(t.whatsapp)}
            className="grid h-12 w-12 place-items-center rounded-xl border border-line text-[#1fa855] hover:bg-[#e8f6ee]"
          >
            <WhatsAppIcon />
          </button>
        </div>
      )}
    </article>
  )
}
