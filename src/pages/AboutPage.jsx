import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  FiGithub, FiHeart, FiZap, FiCode, FiSmartphone,
  FiMail, FiSend, FiCheck, FiTwitter, FiShare2,
  FiBookOpen, FiStar,
} from 'react-icons/fi'
import { quotes, categories } from '../data/quotes'

/* ─────────────────────────────────────────────
   Static data
───────────────────────────────────────────── */
const features = [
  { icon: FiZap,        label: 'Instant',     desc: 'Zero loading delays'  },
  { icon: FiHeart,      label: 'Favorites',   desc: 'Saved to your browser' },
  { icon: FiSmartphone, label: 'Responsive',  desc: 'Works on any device'  },
  { icon: FiCode,       label: 'Open Source', desc: 'Free on GitHub'       },
]

const techStack = [
  { name: 'React 19',      color: '#61dafb', url: 'https://react.dev' },
  { name: 'Vite',          color: '#bd34fe', url: 'https://vitejs.dev' },
  { name: 'Tailwind CSS',  color: '#38bdf8', url: 'https://tailwindcss.com' },
  { name: 'Framer Motion', color: '#ff4154', url: 'https://www.framer.com/motion' },
  { name: 'React Router',  color: '#f44250', url: 'https://reactrouter.com' },
  { name: 'Vitest',        color: '#6e9f18', url: 'https://vitest.dev' },
]

/* count quotes per category */
const categoryStats = categories
  .filter(c => c !== 'All')
  .map(cat => ({
    name: cat,
    count: quotes.filter(q => q.category === cat).length,
  }))
  .sort((a, b) => b.count - a.count)

const maxCount = Math.max(...categoryStats.map(c => c.count))

/* ─────────────────────────────────────────────
   Sub-components
───────────────────────────────────────────── */

/** Stat pill */
function StatBadge({ value, label }) {
  return (
    <div className="flex flex-col items-center px-5 py-4 rounded-2xl
      bg-gray-50 dark:bg-white/[0.04]
      border border-gray-200 dark:border-white/[0.07]">
      <span className="text-2xl sm:text-3xl font-black
        bg-gradient-to-r from-violet-500 to-pink-500 bg-clip-text text-transparent">
        {value}
      </span>
      <span className="text-[11px] font-semibold text-gray-400 dark:text-gray-500 mt-0.5 uppercase tracking-widest">
        {label}
      </span>
    </div>
  )
}

/** Category bar chart row */
function CategoryBar({ name, count, max }) {
  const pct = Math.round((count / max) * 100)
  return (
    <div className="flex items-center gap-3">
      <span className="text-xs font-semibold text-gray-500 dark:text-gray-400 w-24 truncate">{name}</span>
      <div className="flex-1 h-2 rounded-full bg-gray-100 dark:bg-white/[0.06] overflow-hidden">
        <motion.div
          className="h-full rounded-full bg-gradient-to-r from-violet-500 to-pink-500"
          initial={{ width: 0 }}
          animate={{ width: `${pct}%` }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        />
      </div>
      <span className="text-xs font-bold text-gray-400 dark:text-gray-500 w-6 text-right">{count}</span>
    </div>
  )
}

/** Contact / feedback form */
function ContactForm() {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [status, setStatus] = useState('idle') // idle | sending | sent | error

  const handleChange = (e) => setForm(f => ({ ...f, [e.target.name]: e.target.value }))

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!form.name || !form.message) return
    setStatus('sending')
    /* Simulate send — replace with a real endpoint (Formspree, EmailJS, etc.) */
    await new Promise(r => setTimeout(r, 1200))
    setStatus('sent')
  }

  if (status === 'sent') {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="text-center py-8"
      >
        <div className="w-14 h-14 mx-auto mb-4 rounded-2xl
          bg-emerald-500/15 border border-emerald-500/30
          flex items-center justify-center">
          <FiCheck className="w-6 h-6 text-emerald-500" />
        </div>
        <h4 className="font-black text-gray-900 dark:text-white mb-1">Message sent!</h4>
        <p className="text-sm text-gray-400 dark:text-gray-500">Thanks for reaching out. We'll get back to you soon.</p>
        <button
          onClick={() => { setStatus('idle'); setForm({ name: '', email: '', message: '' }) }}
          className="mt-4 text-xs text-violet-500 hover:text-violet-400 font-semibold transition-colors"
        >
          Send another
        </button>
      </motion.div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-3">
      <div className="flex gap-3 flex-col sm:flex-row">
        <input
          name="name"
          value={form.name}
          onChange={handleChange}
          placeholder="Your name"
          required
          className="flex-1 px-4 py-3 rounded-xl text-sm
            bg-gray-50 dark:bg-white/[0.05]
            border border-gray-200 dark:border-white/[0.08]
            text-gray-900 dark:text-white
            placeholder-gray-400 dark:placeholder-gray-600
            focus:outline-none focus:border-violet-400 dark:focus:border-violet-500
            focus:ring-2 focus:ring-violet-400/20 dark:focus:ring-violet-500/20
            transition-colors duration-200"
        />
        <input
          name="email"
          type="email"
          value={form.email}
          onChange={handleChange}
          placeholder="Email (optional)"
          className="flex-1 px-4 py-3 rounded-xl text-sm
            bg-gray-50 dark:bg-white/[0.05]
            border border-gray-200 dark:border-white/[0.08]
            text-gray-900 dark:text-white
            placeholder-gray-400 dark:placeholder-gray-600
            focus:outline-none focus:border-violet-400 dark:focus:border-violet-500
            focus:ring-2 focus:ring-violet-400/20 dark:focus:ring-violet-500/20
            transition-colors duration-200"
        />
      </div>
      <textarea
        name="message"
        value={form.message}
        onChange={handleChange}
        placeholder="Your message, feedback, or feature request…"
        required
        rows={4}
        className="px-4 py-3 rounded-xl text-sm resize-none
          bg-gray-50 dark:bg-white/[0.05]
          border border-gray-200 dark:border-white/[0.08]
          text-gray-900 dark:text-white
          placeholder-gray-400 dark:placeholder-gray-600
          focus:outline-none focus:border-violet-400 dark:focus:border-violet-500
          focus:ring-2 focus:ring-violet-400/20 dark:focus:ring-violet-500/20
          transition-colors duration-200"
      />
      <motion.button
        type="submit"
        disabled={status === 'sending'}
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.97 }}
        className="self-end flex items-center gap-2 px-6 py-3 rounded-xl
          bg-gradient-to-r from-violet-500 to-pink-500
          text-white text-sm font-black
          shadow-[0_4px_16px_rgba(139,92,246,0.35)]
          hover:shadow-[0_6px_24px_rgba(139,92,246,0.5)]
          disabled:opacity-60 disabled:cursor-not-allowed
          transition-shadow duration-200 touch-manipulation"
      >
        {status === 'sending' ? (
          <motion.span animate={{ rotate: 360 }} transition={{ duration: 0.8, repeat: Infinity, ease: 'linear' }}>
            <FiSend className="w-4 h-4" />
          </motion.span>
        ) : (
          <FiSend className="w-4 h-4" />
        )}
        {status === 'sending' ? 'Sending…' : 'Send Message'}
      </motion.button>
    </form>
  )
}

/* ─────────────────────────────────────────────
   Main page
───────────────────────────────────────────── */
export default function AboutPage() {
  const [copiedTech, setCopiedTech] = useState(null)
  const maxCount = Math.max(...categoryStats.map(c => c.count))

  const handleShareApp = async () => {
    const url = window.location.origin
    if (navigator.share) {
      await navigator.share({ title: 'Quote Machine', url }).catch(() => {})
    } else {
      await navigator.clipboard.writeText(url).catch(() => {})
    }
  }

  const handleCopyTech = (name) => {
    navigator.clipboard.writeText(name).catch(() => {})
    setCopiedTech(name)
    setTimeout(() => setCopiedTech(null), 1500)
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="w-full max-w-2xl mx-auto space-y-4 sm:space-y-5"
    >

      {/* ── Hero card ── */}
      <div className="card-shine relative rounded-2xl sm:rounded-3xl p-6 sm:p-10
        bg-white/90 dark:bg-white/[0.045] backdrop-blur-2xl
        border border-gray-200/80 dark:border-white/[0.08]
        shadow-[0_8px_32px_rgba(0,0,0,0.08)] dark:shadow-[0_24px_64px_rgba(0,0,0,0.5)]">

        <div className="absolute -inset-px rounded-2xl sm:rounded-3xl pointer-events-none
          bg-gradient-to-br from-violet-500/5 via-transparent to-pink-500/5
          dark:from-violet-500/10 dark:to-pink-500/10 opacity-60" />

        <div className="relative text-center mb-8">
          <motion.div
            animate={{ y: [0, -5, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
            className="w-14 h-14 sm:w-16 sm:h-16 mx-auto mb-4 rounded-xl sm:rounded-2xl
              bg-gradient-to-br from-violet-500 via-purple-500 to-pink-500
              flex items-center justify-center
              shadow-[0_8px_32px_rgba(139,92,246,0.4)]"
          >
            <span className="text-white font-black text-xl sm:text-2xl">Q</span>
          </motion.div>
          <h2 className="text-2xl sm:text-3xl font-black text-gray-900 dark:text-white tracking-tight mb-2">
            Quote Machine
          </h2>
          <p className="text-gray-500 dark:text-gray-400 text-sm leading-relaxed max-w-sm mx-auto">
            A premium quote experience — browse by category, save favourites, and share inspiration instantly.
          </p>

          {/* Share + GitHub buttons */}
          <div className="flex gap-3 justify-center mt-5">
            <motion.button
              onClick={handleShareApp}
              whileTap={{ scale: 0.95 }}
              className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-bold
                bg-gray-100 dark:bg-white/8
                border border-gray-200 dark:border-white/10
                text-gray-600 dark:text-gray-300
                hover:bg-gray-200 dark:hover:bg-white/15
                transition-colors duration-200 touch-manipulation"
            >
              <FiShare2 className="w-4 h-4" />
              Share App
            </motion.button>
            <motion.a
              href="https://github.com/Badboixixi77/quote-machine"
              target="_blank"
              rel="noopener noreferrer"
              whileTap={{ scale: 0.95 }}
              className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-bold
                bg-gray-900 dark:bg-white
                text-white dark:text-gray-900
                hover:opacity-90 transition-opacity duration-200 touch-manipulation"
            >
              <FiGithub className="w-4 h-4" />
              GitHub
            </motion.a>
          </div>
        </div>

        {/* Stats row */}
        <div className="grid grid-cols-3 gap-3 mb-8">
          <StatBadge value="∞" label="Quotes" />
          <StatBadge value={categories.length - 1} label="Categories" />
          <StatBadge value="Live" label="From API" />
        </div>

        {/* Feature cards */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 sm:gap-3">
          {features.map(({ icon: Icon, label, desc }, i) => (
            <motion.div
              key={label}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.08 }}
              className="p-3.5 sm:p-4 rounded-2xl text-center
                bg-gray-50 dark:bg-white/[0.04]
                border border-gray-200 dark:border-white/[0.07]
                hover:bg-gray-100 dark:hover:bg-white/[0.07]
                hover:border-gray-300 dark:hover:border-white/15
                transition-all duration-200 group"
            >
              <div className="w-8 h-8 mx-auto mb-2 rounded-xl
                bg-gradient-to-br from-violet-500/15 to-pink-500/15
                dark:from-violet-500/20 dark:to-pink-500/20
                flex items-center justify-center">
                <Icon className="w-4 h-4 text-violet-500 dark:text-violet-400" />
              </div>
              <div className="text-xs font-black text-gray-700 dark:text-white/80 leading-tight">{label}</div>
              <div className="text-[10px] text-gray-400 dark:text-gray-600 mt-0.5">{desc}</div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* ── Quote library breakdown ── */}
      <div className="rounded-2xl sm:rounded-3xl p-6 sm:p-8
        bg-white/90 dark:bg-white/[0.045] backdrop-blur-2xl
        border border-gray-200/80 dark:border-white/[0.08]
        shadow-[0_4px_16px_rgba(0,0,0,0.06)] dark:shadow-none">

        <div className="flex items-center gap-2.5 mb-5">
          <div className="w-8 h-8 rounded-xl bg-violet-500/15 dark:bg-violet-500/20
            flex items-center justify-center">
            <FiBookOpen className="w-4 h-4 text-violet-500 dark:text-violet-400" />
          </div>
          <h3 className="font-black text-gray-900 dark:text-white text-base">Quote Library</h3>
        </div>

        <div className="space-y-3">
          {categoryStats.map(({ name, count }) => (
            <CategoryBar key={name} name={name} count={count} max={maxCount} />
          ))}
        </div>
      </div>

      {/* ── Tech stack (clickable) ── */}
      <div className="rounded-2xl sm:rounded-3xl p-6 sm:p-8
        bg-white/90 dark:bg-white/[0.045] backdrop-blur-2xl
        border border-gray-200/80 dark:border-white/[0.08]
        shadow-[0_4px_16px_rgba(0,0,0,0.06)] dark:shadow-none">

        <div className="flex items-center gap-2.5 mb-5">
          <div className="w-8 h-8 rounded-xl bg-pink-500/15 dark:bg-pink-500/20
            flex items-center justify-center">
            <FiStar className="w-4 h-4 text-pink-500 dark:text-pink-400" />
          </div>
          <h3 className="font-black text-gray-900 dark:text-white text-base">Built With</h3>
          <span className="ml-auto text-[11px] text-gray-400 dark:text-gray-600 font-medium">
            click to open · tap to copy
          </span>
        </div>

        <div className="flex flex-wrap gap-2">
          {techStack.map(({ name, color, url }) => (
            <div key={name} className="flex rounded-xl overflow-hidden
              border border-gray-200 dark:border-white/10
              bg-gray-50 dark:bg-white/5">
              {/* Open link */}
              <a
                href={url}
                target="_blank"
                rel="noopener noreferrer"
                className="px-3 py-1.5 text-xs font-bold transition-colors duration-150
                  hover:opacity-80"
                style={{ color }}
              >
                {name}
              </a>
              {/* Copy name */}
              <button
                onClick={() => handleCopyTech(name)}
                className="px-2 border-l border-gray-200 dark:border-white/10
                  text-gray-300 dark:text-gray-600
                  hover:text-gray-600 dark:hover:text-gray-300
                  transition-colors duration-150 touch-manipulation"
                aria-label={`Copy ${name}`}
              >
                <AnimatePresence mode="wait">
                  {copiedTech === name ? (
                    <motion.span key="check"
                      initial={{ scale: 0 }} animate={{ scale: 1 }} exit={{ scale: 0 }}>
                      <FiCheck className="w-3 h-3 text-emerald-500" />
                    </motion.span>
                  ) : (
                    <motion.span key="copy"
                      initial={{ scale: 0 }} animate={{ scale: 1 }} exit={{ scale: 0 }}>
                      <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <rect x="9" y="9" width="13" height="13" rx="2" strokeWidth="2"/>
                        <path d="M5 15H4a2 2 0 01-2-2V4a2 2 0 012-2h9a2 2 0 012 2v1" strokeWidth="2"/>
                      </svg>
                    </motion.span>
                  )}
                </AnimatePresence>
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* ── Contact / Feedback form ── */}
      <div className="rounded-2xl sm:rounded-3xl p-6 sm:p-8
        bg-white/90 dark:bg-white/[0.045] backdrop-blur-2xl
        border border-gray-200/80 dark:border-white/[0.08]
        shadow-[0_4px_16px_rgba(0,0,0,0.06)] dark:shadow-none">

        <div className="flex items-center gap-2.5 mb-5">
          <div className="w-8 h-8 rounded-xl bg-sky-500/15 dark:bg-sky-500/20
            flex items-center justify-center">
            <FiMail className="w-4 h-4 text-sky-500 dark:text-sky-400" />
          </div>
          <h3 className="font-black text-gray-900 dark:text-white text-base">Get in Touch</h3>
        </div>

        <ContactForm />
      </div>

      {/* ── Footer links ── */}
      <div className="flex items-center justify-center gap-6 pb-2">
        <a
          href="https://github.com/Badboixixi77/quote-machine"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-1.5 text-xs font-semibold
            text-gray-400 hover:text-gray-600 dark:hover:text-gray-200
            transition-colors duration-200"
        >
          <FiGithub className="w-3.5 h-3.5" />
          Source Code
        </a>
        <a
          href="https://twitter.com/intent/tweet?text=Check%20out%20Quote%20Machine!&url=https://quote-machine-neon.vercel.app"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-1.5 text-xs font-semibold
            text-gray-400 hover:text-sky-500 dark:hover:text-sky-400
            transition-colors duration-200"
        >
          <FiTwitter className="w-3.5 h-3.5" />
          Share on Twitter
        </a>
      </div>

    </motion.div>
  )
}
