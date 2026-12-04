import { motion } from 'framer-motion'
import { FiGithub, FiHeart, FiZap, FiCode, FiSmartphone } from 'react-icons/fi'

const features = [
  { icon: FiZap,        label: 'Instant',     desc: 'Zero delays'   },
  { icon: FiHeart,      label: 'Favorites',   desc: 'Saved locally' },
  { icon: FiSmartphone, label: 'Responsive',  desc: 'Mobile-first'  },
  { icon: FiCode,       label: 'Open Source', desc: 'On GitHub'     },
]

const techStack = [
  { name: 'React 19',      color: '#61dafb' },
  { name: 'Vite',          color: '#bd34fe' },
  { name: 'Tailwind CSS',  color: '#38bdf8' },
  { name: 'Framer Motion', color: '#ff4154' },
  { name: 'React Router',  color: '#f44250' },
  { name: 'Vitest',        color: '#6e9f18' },
]

export default function AboutPage() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="w-full max-w-2xl mx-auto"
    >
      <div className="card-shine relative rounded-2xl sm:rounded-3xl p-6 sm:p-10 md:p-12
        bg-white/90 dark:bg-white/[0.045]
        backdrop-blur-2xl
        border border-gray-200/80 dark:border-white/[0.08]
        shadow-[0_8px_32px_rgba(0,0,0,0.08)] dark:shadow-[0_24px_64px_rgba(0,0,0,0.5)]">

        {/* Glow overlay */}
        <div className="absolute -inset-px rounded-2xl sm:rounded-3xl pointer-events-none
          bg-gradient-to-br from-violet-500/5 via-transparent to-pink-500/5
          dark:from-violet-500/10 dark:to-pink-500/10 opacity-50" />

        {/* Header */}
        <div className="text-center mb-8 sm:mb-10 relative">
          <motion.div
            animate={{ y: [0, -5, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
            className="w-14 h-14 sm:w-16 sm:h-16 mx-auto mb-4 sm:mb-5 rounded-xl sm:rounded-2xl
              bg-gradient-to-br from-violet-500 via-purple-500 to-pink-500
              flex items-center justify-center
              shadow-[0_8px_32px_rgba(139,92,246,0.4)]"
          >
            <span className="text-white font-black text-xl sm:text-2xl">Q</span>
          </motion.div>
          <h2 className="text-2xl sm:text-3xl font-black text-gray-900 dark:text-white tracking-tight mb-2 sm:mb-3">
            About Quote Machine
          </h2>
          <p className="text-gray-500 dark:text-gray-400 leading-relaxed max-w-sm mx-auto text-sm px-4 sm:px-0">
            A premium quote experience built with modern web tech.
            Browse by category, save your favourites, share the inspiration.
          </p>
        </div>

        {/* Features */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 sm:gap-3 mb-8 sm:mb-10">
          {features.map(({ icon: Icon, label, desc }, i) => (
            <motion.div
              key={label}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.08 }}
              className="p-3.5 sm:p-4 rounded-2xl text-center group
                bg-gray-50 dark:bg-white/[0.04]
                border border-gray-200 dark:border-white/[0.07]
                hover:bg-gray-100 dark:hover:bg-white/[0.07]
                hover:border-gray-300 dark:hover:border-white/15
                transition-all duration-200"
            >
              <div className="w-8 h-8 mx-auto mb-2 rounded-xl
                bg-gradient-to-br from-violet-500/15 to-pink-500/15
                dark:from-violet-500/20 dark:to-pink-500/20
                flex items-center justify-center">
                <Icon className="w-4 h-4 text-violet-500 dark:text-violet-400" />
              </div>
              <div className="text-xs font-black text-gray-700 dark:text-white/80 tracking-tight leading-tight">
                {label}
              </div>
              <div className="text-[10px] text-gray-400 dark:text-gray-600 mt-0.5">{desc}</div>
            </motion.div>
          ))}
        </div>

        {/* Tech stack */}
        <div className="text-center mb-8 sm:mb-10">
          <h3 className="text-[10px] font-black uppercase tracking-[0.25em]
            text-gray-400 dark:text-gray-600 mb-3 sm:mb-4">
            Tech Stack
          </h3>
          <div className="flex flex-wrap justify-center gap-2">
            {techStack.map(({ name, color }) => (
              <span
                key={name}
                className="px-3 py-1.5 rounded-xl text-xs font-bold
                  bg-gray-100 dark:bg-white/5
                  border border-gray-200 dark:border-white/10"
                style={{ color }}
              >
                {name}
              </span>
            ))}
          </div>
        </div>

        {/* GitHub CTA */}
        <div className="text-center">
          <motion.a
            href="https://github.com/Badboixixi77/quote-machine"
            target="_blank"
            rel="noopener noreferrer"
            whileTap={{ scale: 0.96 }}
            className="inline-flex items-center gap-2.5
              w-full sm:w-auto justify-center
              px-7 py-3.5 rounded-2xl
              bg-gray-900 dark:bg-white
              text-white dark:text-gray-900
              font-black text-sm
              shadow-[0_4px_16px_rgba(0,0,0,0.15)] dark:shadow-[0_8px_32px_rgba(255,255,255,0.12)]
              hover:shadow-[0_8px_24px_rgba(0,0,0,0.2)] dark:hover:shadow-[0_12px_40px_rgba(255,255,255,0.18)]
              transition-shadow duration-300 touch-manipulation"
          >
            <FiGithub className="w-4 h-4" />
            View on GitHub
          </motion.a>
        </div>
      </div>
    </motion.div>
  )
}
