import { useEffect, useState } from 'react'
import {
  AlertTriangle, CalendarCheck, Clock, IndianRupee, MapPin, Phone, PhoneOff, Sparkles, Users, Volume2, Square,
  PhoneMissed, Ban, ThumbsDown, BellRing, ShieldAlert, Check,
} from 'lucide-react'
import { Drawer } from './Drawer'
import { WhatsAppIcon } from './WhatsAppIcon'
import { fmtPay, t, waMessage, type Job, type Lang } from '../data'

const speechOK = typeof window !== 'undefined' && 'speechSynthesis' in window

function useL(lang: Lang) {
  return (b: { en: string; hi: string }) => b[lang]
}

/* ---------- 1. Before you call ---------- */
export function BeforeCallSheet({
  job, lang, onClose, onCallNow,
}: { job: Job; lang: Lang; onClose: () => void; onCallNow: (dontShow: boolean) => void }) {
  const L = useL(lang)
  const [dontShow, setDontShow] = useState(false)
  const [speaking, setSpeaking] = useState(false)

  const questions = job.questions
  useEffect(() => () => { if (speechOK) window.speechSynthesis.cancel() }, [])

  const listen = () => {
    if (!speechOK) return
    const synth = window.speechSynthesis
    if (speaking) { synth.cancel(); setSpeaking(false); return }
    const u = new SpeechSynthesisUtterance(questions.map((q) => L(q)).join('. '))
    u.lang = lang === 'hi' ? 'hi-IN' : 'en-IN'
    u.rate = 0.9
    u.onend = () => setSpeaking(false)
    synth.cancel()
    synth.speak(u)
    setSpeaking(true)
  }

  const who = job.gender === 'men' ? L(t.menOnly) : job.gender === 'women' ? L(t.womenWelcome) : L(t.anyone)

  return (
    <Drawer
      title={L(t.beforeCall)}
      onClose={onClose}
      closeLabel={L(t.close)}
      footer={
        <>
          <button
            onClick={() => onCallNow(dontShow)}
            className="flex h-14 w-full items-center justify-center gap-2 rounded-xl bg-call text-lg font-semibold text-white hover:bg-call-dark active:scale-[.98]"
          >
            <Phone size={20} /> {L(t.callNow)}
          </button>
          {job.usuallyReplies && (
            <p className="mt-2 text-center text-xs font-medium text-call-dark">{L(t.usuallyReplies)}</p>
          )}
          <label className="mt-1 flex cursor-pointer items-center justify-center gap-2 py-1 text-sm text-muted">
            <input type="checkbox" checked={dontShow} onChange={(e) => setDontShow(e.target.checked)} className="h-4 w-4 accent-brand" />
            {L(t.dontShow)}
          </label>
        </>
      }
    >
      <p className="text-sm text-muted">
        {L(job.title)} · {job.company}
      </p>

      {/* Confirm the facts that decide fit: compact, one glance */}
      <ul className="mt-2 space-y-2 rounded-2xl border border-line p-3 text-[15px]">
        <li className="flex items-center gap-2.5">
          <IndianRupee size={17} className="shrink-0 text-muted" aria-label={L(t.pay)} />
          <span className="font-semibold">{fmtPay(job.payMin)}{job.payMax ? `–${fmtPay(job.payMax).slice(1)}` : ''}{L(t.perMonth)}</span>
        </li>
        <li className="flex items-center gap-2.5">
          <Clock size={17} className="shrink-0 text-muted" aria-label={L(t.shift)} />
          {job.shift ? L(job.shift) : <span className="text-warn">{L(t.shiftAsk)}</span>}
        </li>
        <li className="flex items-center gap-2.5">
          <Users size={17} className="shrink-0 text-muted" aria-label={L(t.whoCanApply)} />
          <span className={job.gender === 'men' ? 'font-semibold text-warn' : ''}>{who}</span>
        </li>
        <li className="flex items-start gap-2.5">
          <MapPin size={17} className="mt-0.5 shrink-0 text-muted" aria-label={L(t.address)} />
          <span className="text-sm">
            <b className="font-semibold">{job.distanceKm} km</b> · {L(job.travel)}
            <br />
            {job.address}
          </span>
        </li>
      </ul>

      {/* Fee warning: at the moment it matters */}
      <div className="mt-3 flex gap-3 rounded-2xl bg-warn-soft p-3.5">
        <AlertTriangle size={22} className="shrink-0 text-warn" />
        <div>
          <p className="font-semibold text-warn">{L(t.feeTitle)}</p>
          <p className="mt-0.5 text-sm text-ink/80">{L(t.feeBody)}</p>
        </div>
      </div>

      {/* AI questions */}
      <div className="mt-3">
        <div className="flex items-center justify-between">
          <h3 className="font-semibold">{L(t.ask3)}</h3>
          {speechOK && (
            <button
              onClick={listen}
              className="inline-flex h-9 items-center gap-1.5 rounded-full bg-brand-soft px-3 text-sm font-semibold text-brand hover:bg-[#e0e3f7]"
              aria-pressed={speaking}
            >
              {speaking ? <Square size={14} /> : <Volume2 size={16} />} {speaking ? L(t.stop) : L(t.listen)}
            </button>
          )}
        </div>
        <ol className="mt-2 space-y-2">
          {questions.map((q, i) => (
            <li key={i} className="flex gap-3 rounded-xl border border-line px-3 py-2.5 text-[15px]">
              <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-brand text-xs font-bold text-white">{i + 1}</span>
              {L(q)}
            </li>
          ))}
        </ol>
        <p className="mt-2 flex items-center gap-1 text-xs text-muted">
          <Sparkles size={12} /> {L(t.aiNote)}
        </p>
      </div>
    </Drawer>
  )
}

/* ---------- 2. Calling (simulated) ---------- */
export function CallingScreen({ job, lang, onEnd }: { job: Job; lang: Lang; onEnd: () => void }) {
  const L = useL(lang)
  const [secs, setSecs] = useState(0)
  useEffect(() => {
    const id = setInterval(() => setSecs((s) => s + 1), 1000)
    return () => clearInterval(id)
  }, [])
  return (
    <div className="anim-fade fixed inset-0 z-50 flex flex-col items-center justify-between bg-[#14182b] px-6 py-16 text-white" role="dialog" aria-label={L(t.calling)}>
      <div className="text-center">
        <p className="text-sm text-white/60">{L(t.calling)}</p>
        <p className="mt-2 text-2xl font-semibold">{job.company}</p>
        <p className="text-white/70">{L(job.title)}</p>
        <p className="mt-3 font-mono text-white/60">0:{String(secs).padStart(2, '0')}</p>
      </div>
      <div className="anim-ring grid h-24 w-24 place-items-center rounded-full bg-call">
        <Phone size={36} />
      </div>
      <div className="text-center">
        <button onClick={onEnd} className="grid h-16 w-16 place-items-center rounded-full bg-[#e5484d] hover:bg-[#cf3d42]" aria-label={L(t.endCall)}>
          <PhoneOff size={28} />
        </button>
        <p className="mt-2 text-sm text-white/60">{L(t.endCall)}</p>
        <p className="mt-6 max-w-xs text-xs text-white/40">
          {lang === 'hi' ? 'डेमो: असली कॉल नहीं होती' : 'Demo: no real call is placed'}
        </p>
      </div>
    </div>
  )
}

/* ---------- 3. After the call ---------- */
type Step = 'ask' | 'fixed' | 'noanswer' | 'money'

export function AfterCallSheet({
  job, lang, onClose, onInterview, onReport, onNotForMe, onWhatsAppSent, onRemind,
}: {
  job: Job
  lang: Lang
  onClose: () => void
  onInterview: (when: string) => void
  onReport: () => void
  onNotForMe: () => void
  onWhatsAppSent: () => void
  onRemind: () => void
}) {
  const L = useL(lang)
  const [step, setStep] = useState<Step>('ask')

  if (step === 'fixed') {
    const days = [t.tomorrow, t.dayAfter, t.thisWeek]
    return (
      <Drawer title={L(t.whenInterview)} onClose={onClose} closeLabel={L(t.close)}>
        <div className="grid gap-2 pb-2">
          {days.map((d) => (
            <button
              key={d.en}
              onClick={() => onInterview(L(d))}
              className="flex h-14 items-center gap-3 rounded-xl border border-line px-4 text-left text-base font-medium hover:border-brand hover:bg-brand-soft"
            >
              <CalendarCheck size={20} className="text-brand" /> {L(d)}
            </button>
          ))}
        </div>
      </Drawer>
    )
  }

  if (step === 'noanswer') {
    return (
      <Drawer
        title={L(t.noAnswerTitle)}
        onClose={onClose}
        closeLabel={L(t.close)}
        footer={
          <div className="grid gap-2">
            <button onClick={onWhatsAppSent} className="flex h-14 items-center justify-center gap-2 rounded-xl bg-[#1fa855] text-lg font-semibold text-white hover:bg-[#188f48]">
              <WhatsAppIcon /> {L(t.send)}
            </button>
            <button onClick={onRemind} className="flex h-12 items-center justify-center gap-2 rounded-xl text-base font-semibold text-brand hover:bg-brand-soft">
              <BellRing size={18} /> {L(t.retry1h)}
            </button>
          </div>
        }
      >
        <p className="text-xs text-muted">{L(t.messageFor)} · {job.company}</p>
        <div className="mt-2 rounded-2xl rounded-tr-sm bg-[#dcf8c6] p-4 text-[15px] leading-relaxed text-[#1b2a1b]">{waMessage(job, lang)}</div>
      </Drawer>
    )
  }

  if (step === 'money') {
    return (
      <Drawer
        title={L(t.moneyTitle)}
        onClose={onReport}
        closeLabel={L(t.close)}
        footer={
          <button onClick={onReport} className="h-14 w-full rounded-xl bg-brand text-lg font-semibold text-white hover:bg-brand-dark">
            {L(t.done)}
          </button>
        }
      >
        <div className="flex gap-3 rounded-2xl bg-[#fdecec] p-4">
          <ShieldAlert size={24} className="shrink-0 text-[#c4302b]" />
          <p className="text-[15px]">{L(t.moneyBody)}</p>
        </div>
      </Drawer>
    )
  }

  const options = [
    { key: 'fixed', label: L(t.oFixed), icon: <Check size={20} />, cls: 'text-call-dark', run: () => setStep('fixed') },
    { key: 'noanswer', label: L(t.oNoAnswer), icon: <PhoneMissed size={20} />, cls: 'text-brand', run: () => setStep('noanswer') },
    { key: 'money', label: L(t.oMoney), icon: <Ban size={20} />, cls: 'text-[#c4302b]', run: () => setStep('money') },
    { key: 'no', label: L(t.oNotForMe), icon: <ThumbsDown size={20} />, cls: 'text-muted', run: onNotForMe },
  ]
  return (
    <Drawer title={L(t.howWent)} onClose={onClose} closeLabel={L(t.close)}>
      <p className="text-sm text-muted">{L(job.title)} · {job.company}</p>
      <div className="mt-3 grid grid-cols-2 gap-2 pb-2">
        {options.map((o) => (
          <button
            key={o.key}
            onClick={o.run}
            className="flex h-24 flex-col items-center justify-center gap-2 rounded-2xl border border-line text-[15px] font-semibold hover:border-brand hover:bg-brand-soft"
          >
            <span className={o.cls}>{o.icon}</span>
            {o.label}
          </button>
        ))}
      </div>
      <button onClick={onClose} className="mt-1 w-full py-2 text-sm font-medium text-muted">{L(t.skip)}</button>
    </Drawer>
  )
}

/* ---------- WhatsApp from the card ---------- */
export function WhatsAppSheet({ job, lang, onClose, onSend }: { job: Job; lang: Lang; onClose: () => void; onSend: () => void }) {
  const L = useL(lang)
  const msg = lang === 'hi'
    ? `नमस्ते, मैंने WorkIndia पर आपकी "${job.title.hi}" की नौकरी देखी। क्या यह जगह अभी खाली है? इंटरव्यू कब हो सकता है?`
    : `Hello, I saw your "${job.title.en}" job on WorkIndia. Is it still open? When can I come for an interview?`
  return (
    <Drawer
      title={L(t.whatsapp)}
      onClose={onClose}
      closeLabel={L(t.close)}
      footer={
        <button onClick={onSend} className="flex h-14 w-full items-center justify-center gap-2 rounded-xl bg-[#1fa855] text-lg font-semibold text-white hover:bg-[#188f48]">
          <WhatsAppIcon /> {L(t.send)}
        </button>
      }
    >
      <p className="text-xs text-muted">{L(t.messageFor)} · {job.company}</p>
      <div className="mt-2 rounded-2xl rounded-tr-sm bg-[#dcf8c6] p-4 text-[15px] leading-relaxed text-[#1b2a1b]">{msg}</div>
      <div className="mt-4 flex gap-3 rounded-2xl bg-warn-soft p-3 text-sm">
        <AlertTriangle size={18} className="shrink-0 text-warn" />
        <span>{L(t.feeTitle)}. {L(t.feeBody)}</span>
      </div>
    </Drawer>
  )
}
