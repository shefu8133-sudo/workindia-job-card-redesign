export type Lang = 'en' | 'hi'
export type Bi = { en: string; hi: string }
export type Gender = 'any' | 'men' | 'women'

export type Job = {
  id: string
  title: Bi
  company: string
  payMin: number
  payMax?: number
  incentives?: boolean
  area: Bi
  city: Bi
  address: string
  distanceKm: number
  travel: Bi
  /** null = employer didn't post a shift */
  shift: Bi | null
  nightShift?: boolean
  /** Hours (24h) when the employer takes calls */
  callFrom: number
  callTo: number
  gender: Gender
  english: 'none' | 'basic' | 'good'
  experience: Bi
  verified: boolean
  usuallyReplies?: boolean
  filled?: boolean
  /** Questions an AI drafts from the job post, shown before the call */
  questions: Bi[]
}

export const jobs: Job[] = [
  {
    id: 'delivery',
    title: { en: 'Delivery Partner', hi: 'डिलीवरी पार्टनर' },
    company: 'Swiftkart Logistics',
    payMin: 18000,
    payMax: 24000,
    incentives: true,
    area: { en: 'Okhla Phase 2', hi: 'ओखला फेज़ 2' },
    city: { en: 'Delhi', hi: 'दिल्ली' },
    address: 'B-42, Okhla Industrial Area Phase 2, New Delhi',
    distanceKm: 4.2,
    travel: { en: '20 min by bus', hi: 'बस से 20 मिनट' },
    shift: { en: '9 AM – 7 PM · Mon–Sat', hi: 'सुबह 9 – शाम 7 · सोम–शनि' },
    callFrom: 10,
    callTo: 17,
    gender: 'any',
    english: 'none',
    experience: { en: 'Freshers OK', hi: 'फ्रेशर चलेंगे' },
    verified: true,
    usuallyReplies: true,
    questions: [
      { en: 'Is a bike given, or do I need my own?', hi: 'बाइक कंपनी देगी या अपनी लानी होगी?' },
      { en: 'How are incentives paid: daily or monthly?', hi: 'इंसेंटिव रोज़ मिलेगा या महीने में?' },
      { en: 'When and where is the interview?', hi: 'इंटरव्यू कब और कहाँ है?' },
    ],
  },
  {
    id: 'telecaller',
    title: { en: 'Telecaller (Hindi)', hi: 'टेलीकॉलर (हिंदी)' },
    company: 'BrightPath Finserv',
    payMin: 15000,
    payMax: 20000,
    area: { en: 'Sector 63', hi: 'सेक्टर 63' },
    city: { en: 'Noida, UP', hi: 'नोएडा, यूपी' },
    address: 'H-118, Sector 63, Noida, Uttar Pradesh',
    distanceKm: 11,
    travel: { en: '45 min by metro', hi: 'मेट्रो से 45 मिनट' },
    shift: { en: '10 AM – 6 PM · Mon–Sat', hi: 'सुबह 10 – शाम 6 · सोम–शनि' },
    callFrom: 11,
    callTo: 16,
    gender: 'women',
    english: 'basic',
    experience: { en: 'Freshers OK', hi: 'फ्रेशर चलेंगे' },
    verified: true,
    usuallyReplies: true,
    questions: [
      { en: 'Is there a monthly target? What if I miss it?', hi: 'महीने का टारगेट कितना है? पूरा न हो तो क्या होगा?' },
      { en: 'Is salary fixed, or part of it on commission?', hi: 'सैलरी फिक्स है या कुछ हिस्सा कमीशन पर?' },
      { en: 'When and where is the interview?', hi: 'इंटरव्यू कब और कहाँ है?' },
    ],
  },
  {
    id: 'guard',
    title: { en: 'Security Guard', hi: 'सिक्योरिटी गार्ड' },
    company: 'Shield Force Services',
    payMin: 16500,
    area: { en: 'Udyog Vihar', hi: 'उद्योग विहार' },
    city: { en: 'Gurugram, Haryana', hi: 'गुरुग्राम, हरियाणा' },
    address: 'Plot 214, Udyog Vihar Phase 1, Gurugram, Haryana',
    distanceKm: 18,
    travel: { en: '55 min by metro', hi: 'मेट्रो से 55 मिनट' },
    shift: { en: '8 PM – 8 AM · 6 days', hi: 'रात 8 – सुबह 8 · 6 दिन' },
    nightShift: true,
    callFrom: 10,
    callTo: 18,
    gender: 'men',
    english: 'none',
    experience: { en: '1+ year', hi: '1+ साल' },
    verified: true,
    questions: [
      { en: 'Is the uniform free, or cut from salary?', hi: 'वर्दी फ्री है या सैलरी से कटेगी?' },
      { en: 'Is there a weekly off? Is overtime paid?', hi: 'हफ्ते में छुट्टी है? ओवरटाइम मिलता है?' },
      { en: 'When and where is the interview?', hi: 'इंटरव्यू कब और कहाँ है?' },
    ],
  },
  {
    id: 'retail',
    title: { en: 'Retail Sales Associate', hi: 'रिटेल सेल्स एसोसिएट' },
    company: 'Urban Threads',
    payMin: 14000,
    payMax: 18000,
    area: { en: 'Lajpat Nagar', hi: 'लाजपत नगर' },
    city: { en: 'Delhi', hi: 'दिल्ली' },
    address: 'Shop 12, Central Market, Lajpat Nagar 2, New Delhi',
    distanceKm: 3,
    travel: { en: '15 min by auto', hi: 'ऑटो से 15 मिनट' },
    shift: null,
    callFrom: 10,
    callTo: 19,
    gender: 'women',
    english: 'basic',
    experience: { en: 'Freshers OK', hi: 'फ्रेशर चलेंगे' },
    verified: false,
    questions: [
      { en: 'What are the working hours and weekly off?', hi: 'काम का समय क्या है? हफ्ते में छुट्टी कब है?' },
      { en: 'Is there a sales target or incentive?', hi: 'कोई सेल्स टारगेट या इंसेंटिव है?' },
      { en: 'When and where is the interview?', hi: 'इंटरव्यू कब और कहाँ है?' },
    ],
  },
  {
    id: 'lab',
    title: { en: 'Lab Technician', hi: 'लैब टेक्नीशियन' },
    company: 'Apex Fasteners',
    payMin: 25000,
    payMax: 30000,
    area: { en: 'Sector 24', hi: 'सेक्टर 24' },
    city: { en: 'Faridabad, Haryana', hi: 'फरीदाबाद, हरियाणा' },
    address: 'Plot 362, Sector 24, Faridabad, Haryana',
    distanceKm: 22,
    travel: { en: '1 hr 10 min by metro', hi: 'मेट्रो से 1 घंटा 10 मिनट' },
    shift: { en: '9 AM – 6 PM · Mon–Sat', hi: 'सुबह 9 – शाम 6 · सोम–शनि' },
    callFrom: 11,
    callTo: 16,
    gender: 'men',
    english: 'basic',
    experience: { en: '2+ years', hi: '2+ साल' },
    verified: true,
    usuallyReplies: true,
    questions: [
      { en: 'Which tests will I run: hardness, tensile, salt spray?', hi: 'कौन-से टेस्ट करने होंगे: हार्डनेस, टेंसाइल, सॉल्ट स्प्रे?' },
      { en: 'Is PF and ESI given?', hi: 'PF और ESI मिलेगा?' },
      { en: 'When and where is the interview?', hi: 'इंटरव्यू कब और कहाँ है?' },
    ],
  },
  {
    id: 'cook',
    title: { en: 'Cook (North Indian)', hi: 'कुक (नॉर्थ इंडियन)' },
    company: 'Spice Route Kitchen',
    payMin: 13000,
    payMax: 16000,
    area: { en: 'Malviya Nagar', hi: 'मालवीय नगर' },
    city: { en: 'Delhi', hi: 'दिल्ली' },
    address: 'D-9, Malviya Nagar, New Delhi',
    distanceKm: 5,
    travel: { en: '25 min by bus', hi: 'बस से 25 मिनट' },
    shift: { en: '11 AM – 10 PM · 6 days', hi: 'सुबह 11 – रात 10 · 6 दिन' },
    callFrom: 11,
    callTo: 17,
    gender: 'any',
    english: 'none',
    experience: { en: '1+ year', hi: '1+ साल' },
    verified: true,
    filled: true,
    questions: [],
  },
]

export const t = {
  concept: { en: 'Redesign concept by Shefali Sharma · not affiliated with WorkIndia', hi: 'रीडिज़ाइन कॉन्सेप्ट: शेफाली शर्मा · WorkIndia से जुड़ा नहीं' },
  jobsNear: { en: 'Jobs near Lajpat Nagar', hi: 'लाजपत नगर के पास नौकरियाँ' },
  search: { en: 'Search jobs, e.g. driver', hi: 'नौकरी खोजें, जैसे ड्राइवर' },
  womenOnly: { en: 'Open to women', hi: 'महिलाओं के लिए खुली' },
  perMonth: { en: '/month', hi: '/महीना' },
  incentives: { en: '+ incentives', hi: '+ इंसेंटिव' },
  shiftAsk: { en: 'Shift not given · ask HR', hi: 'समय नहीं बताया · HR से पूछें' },
  menOnly: { en: 'Men only', hi: 'सिर्फ़ पुरुष' },
  womenWelcome: { en: 'Women welcome', hi: 'महिलाएँ आवेदन करें' },
  noEnglish: { en: 'No English needed', hi: 'अंग्रेज़ी ज़रूरी नहीं' },
  basicEnglish: { en: 'Basic English', hi: 'थोड़ी अंग्रेज़ी' },
  night: { en: 'Night shift', hi: 'नाइट शिफ्ट' },
  verified: { en: 'Verified employer', hi: 'वेरिफ़ाइड कंपनी' },
  noFees: { en: "Employer can't charge you", hi: 'कंपनी पैसे नहीं ले सकती' },
  usuallyReplies: { en: 'Usually picks up', hi: 'अक्सर फ़ोन उठाते हैं' },
  hrNow: { en: 'HR available now', hi: 'HR अभी उपलब्ध' },
  callsOpen: { en: 'Calls open', hi: 'कॉल का समय' },
  call: { en: 'Call HR', hi: 'HR को कॉल करें' },
  remind: { en: 'Remind me at', hi: 'याद दिलाएँ' },
  filled: { en: 'Position filled', hi: 'जगह भर गई' },
  whatsapp: { en: 'WhatsApp', hi: 'व्हाट्सऐप' },
  beforeCall: { en: 'Before you call', hi: 'कॉल से पहले' },
  pay: { en: 'Pay', hi: 'सैलरी' },
  shift: { en: 'Shift', hi: 'समय' },
  address: { en: 'Address', hi: 'पता' },
  whoCanApply: { en: 'Who can apply', hi: 'कौन आवेदन कर सकता है' },
  anyone: { en: 'Men and women', hi: 'पुरुष और महिलाएँ' },
  feeTitle: { en: 'Never pay to get a job', hi: 'नौकरी के लिए कभी पैसे न दें' },
  feeBody: { en: 'No registration, training, uniform or deposit fee. The interview is only at the address above. If they ask for money or change the place, report it.', hi: 'रजिस्ट्रेशन, ट्रेनिंग, वर्दी या डिपॉज़िट की कोई फ़ीस नहीं। इंटरव्यू सिर्फ़ ऊपर दिए पते पर होगा। अगर पैसे माँगें या जगह बदलें, तो रिपोर्ट करें।' },
  ask3: { en: 'Ask these on the call', hi: 'कॉल पर यह पूछें' },
  aiNote: { en: 'Suggested by AI from this job post', hi: 'इस जॉब पोस्ट से AI ने सुझाए' },
  listen: { en: 'Listen', hi: 'सुनें' },
  stop: { en: 'Stop', hi: 'रोकें' },
  callNow: { en: 'Call now', hi: 'अभी कॉल करें' },
  dontShow: { en: "Don't show this again", hi: 'यह दोबारा न दिखाएँ' },
  calling: { en: 'Calling HR…', hi: 'HR को कॉल हो रहा है…' },
  endCall: { en: 'End call', hi: 'कॉल काटें' },
  howWent: { en: 'How did the call go?', hi: 'कॉल कैसी रही?' },
  oFixed: { en: 'Interview fixed', hi: 'इंटरव्यू तय हुआ' },
  oNoAnswer: { en: 'No answer', hi: 'फ़ोन नहीं उठा' },
  oMoney: { en: 'Asked money / felt unsafe', hi: 'पैसे माँगे / असुरक्षित लगा' },
  oNotForMe: { en: 'Not for me', hi: 'मेरे लिए नहीं' },
  skip: { en: 'Skip', hi: 'छोड़ें' },
  whenInterview: { en: 'When is the interview?', hi: 'इंटरव्यू कब है?' },
  tomorrow: { en: 'Tomorrow', hi: 'कल' },
  dayAfter: { en: 'Day after', hi: 'परसों' },
  thisWeek: { en: 'Later this week', hi: 'इसी हफ्ते' },
  saved: { en: 'Interview saved. We will remind you the day before.', hi: 'इंटरव्यू सेव हो गया। एक दिन पहले याद दिलाएँगे।' },
  noAnswerTitle: { en: 'HR may be busy. Send a WhatsApp?', hi: 'HR व्यस्त हो सकते हैं। व्हाट्सऐप भेजें?' },
  send: { en: 'Send on WhatsApp', hi: 'व्हाट्सऐप पर भेजें' },
  retry1h: { en: 'Remind me to call in 1 hour', hi: '1 घंटे बाद कॉल याद दिलाएँ' },
  moneyTitle: { en: 'Thank you for reporting', hi: 'रिपोर्ट करने के लिए धन्यवाद' },
  moneyBody: { en: 'Don’t pay anything and don’t go to any other address. Our team will check this employer within 24 hours, hide the job if needed, and update you in the app.', hi: 'कुछ भी न दें और किसी दूसरे पते पर न जाएँ। हमारी टीम 24 घंटे में इस कंपनी की जाँच करेगी और ऐप में आपको बताएगी।' },
  done: { en: 'Done', hi: 'ठीक है' },
  interviewOn: { en: 'Interview', hi: 'इंटरव्यू' },
  reported: { en: 'Reported', hi: 'रिपोर्ट किया' },
  hidden: { en: 'Hidden', hi: 'छिपाया' },
  undo: { en: 'Undo', hi: 'वापस' },
  waSent: { en: 'WhatsApp message sent', hi: 'व्हाट्सऐप मैसेज भेजा' },
  willRemind: { en: 'We will remind you at', hi: 'हम याद दिलाएँगे' },
  demoTime: { en: 'Demo time', hi: 'डेमो समय' },
  reset: { en: 'Reset demo', hi: 'डेमो रीसेट' },
  messageFor: { en: 'Message', hi: 'मैसेज' },
  close: { en: 'Close', hi: 'बंद करें' },
  showing: { en: 'jobs', hi: 'नौकरियाँ' },
} satisfies Record<string, Bi>

export function fmtPay(n: number) {
  return '₹' + n.toLocaleString('en-IN')
}

export function fmtHour(h: number, lang: Lang) {
  const suffix = h < 12 ? (lang === 'hi' ? 'सुबह' : 'AM') : lang === 'hi' ? (h < 17 ? 'दोपहर' : 'शाम') : 'PM'
  const hr = h % 12 === 0 ? 12 : h % 12
  return lang === 'hi' ? `${suffix} ${hr} बजे` : `${hr} ${suffix}`
}

export function waMessage(job: Job, lang: Lang) {
  return lang === 'hi'
    ? `नमस्ते, मैंने WorkIndia पर आपकी "${job.title.hi}" की नौकरी देखी। मैंने कॉल किया था पर बात नहीं हो पाई। इंटरव्यू के लिए कब आ सकता/सकती हूँ?`
    : `Hello, I saw your "${job.title.en}" job on WorkIndia. I called but couldn't reach you. When can I come for an interview?`
}
