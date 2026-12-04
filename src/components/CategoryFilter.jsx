import { motion } from 'framer-motion'
import { categories } from '../data/quotes'

const categoryEmoji = {
  All:          '\u2726',
  Motivational: '\u26A1',
  Philosophy:   '\uD83E\uDDE0',
  Life:         '\uD83C\uDF3F',
  Wisdom:       '\uD83D\uDCA1',
  Love:         '\u2665',
  Humor:        '\uD83D\uDE04',
}

export default function CategoryFilter({ activeCategory, onChange }) {
  return (
    /* Horizontal scroll on mobile, wrap on larger screens */
    <div className="w-full max-w-3xl mx-auto mb-6 sm:mb-10">
      <div className="
        flex gap-2
        overflow-x-auto sm:flex-wrap sm:justify-center
        px-3 sm:px-2
        pb-2 sm:pb-0
        scrollbar-hide
        snap-x snap-mandatory sm:snap-none
      ">
        {categories.map((cat, i) => {
          const active = activeCategory === cat
          return (
            <motion.button
              key={cat}
              initial={{ opacity: 0, y: 12, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ delay: i * 0.04, type: 'spring', stiffness: 300, damping: 22 }}
              whileTap={{ scale: 0.92 }}
              onClick={() => onChange(cat)}
              className={[
                'relative flex-shrink-0 snap-start',
                'flex items-center gap-1.5',
                'px-3.5 sm:px-4 py-2 sm:py-2 rounded-2xl',
                'text-[11px] sm:text-xs font-bold uppercase tracking-widest',
                'transition-all duration-200 select-none',
                /* min touch target */
                'min-h-[36px] min-w-[64px] justify-center',
                active
                  ? 'text-white shadow-lg'
                  : 'text-gray-500 active:text-gray-200 bg-white/[0.04] border border-white/[0.07]',
              ].join(' ')}
            >
              {active && (
                <motion.div
                  layoutId="activeCat"
                  className="absolute inset-0 rounded-2xl"
                  style={{
                    background: 'linear-gradient(135deg, rgba(139,92,246,0.5), rgba(236,72,153,0.4))',
                    border: '1px solid rgba(255,255,255,0.15)',
                    boxShadow: '0 4px 20px rgba(139,92,246,0.3)',
                  }}
                  transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                />
              )}
              <span className="relative z-10 text-[11px]">{categoryEmoji[cat]}</span>
              <span className="relative z-10">{cat}</span>
            </motion.button>
          )
        })}
      </div>
    </div>
  )
}
