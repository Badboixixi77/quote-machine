import { motion, AnimatePresence } from 'framer-motion'

export default function QuoteCard({ quote, color }) {
  return (
    <div className="relative w-full max-w-3xl mx-auto">

      {/* Glow halos */}
      <div
        className="absolute -inset-px rounded-2xl sm:rounded-3xl opacity-20 dark:opacity-25
          blur-3xl transition-all duration-700 pointer-events-none"
        style={{ background: `radial-gradient(ellipse at center, ${color}, transparent 70%)` }}
      />
      <div
        className="absolute -inset-[2px] rounded-2xl sm:rounded-3xl opacity-10
          blur-xl transition-all duration-700 pointer-events-none"
        style={{ background: `linear-gradient(135deg, ${color}80, transparent 60%)` }}
      />

      {/* Border ring */}
      <div
        className="absolute -inset-px rounded-2xl sm:rounded-3xl pointer-events-none transition-all duration-700"
        style={{
          background: `linear-gradient(135deg, ${color}40 0%, transparent 50%, ${color}20 100%)`,
          WebkitMask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
          WebkitMaskComposite: 'xor',
          maskComposite: 'exclude',
          padding: '1px',
        }}
      />

      {/* Card body */}
      <motion.div
        id="quote-box"
        className="card-shine relative rounded-2xl sm:rounded-3xl
          p-6 sm:p-10 md:p-14 text-center
          bg-white/80 dark:bg-white/[0.045]
          backdrop-blur-2xl
          border border-gray-200/80 dark:border-white/[0.08]
          shadow-[0_8px_32px_rgba(0,0,0,0.08)] dark:shadow-[0_16px_48px_rgba(0,0,0,0.5)]"
        layout
      >
        {/* Decorative quote mark */}
        <div
          className="absolute top-4 left-5 sm:top-6 sm:left-8
            text-5xl sm:text-7xl font-serif leading-none select-none pointer-events-none"
          style={{ color: `${color}20` }}
          aria-hidden
        >"</div>

        {/* Quote text */}
        <AnimatePresence mode="wait">
          <motion.p
            id="text"
            data-testid="quote-text"
            key={quote.text}
            initial={{ opacity: 0, y: 14, filter: 'blur(8px)' }}
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            exit={{ opacity: 0, y: -10, filter: 'blur(6px)' }}
            transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
            className="font-serif relative z-10
              text-lg sm:text-2xl md:text-3xl lg:text-4xl
              font-medium leading-relaxed
              text-gray-800 dark:text-white/90
              mb-6 sm:mb-8 px-2 sm:px-4"
          >
            {quote.text}
          </motion.p>
        </AnimatePresence>

        {/* Divider */}
        <div className="flex items-center justify-center gap-3 mb-4 sm:mb-6">
          <div className="h-px flex-1 max-w-[60px] sm:max-w-[80px] rounded-full"
            style={{ background: `linear-gradient(to right, transparent, ${color}50)` }} />
          <div className="w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ background: color }} />
          <div className="h-px flex-1 max-w-[60px] sm:max-w-[80px] rounded-full"
            style={{ background: `linear-gradient(to left, transparent, ${color}50)` }} />
        </div>

        {/* Author */}
        <AnimatePresence mode="wait">
          <motion.p
            id="author"
            data-testid="quote-author"
            key={quote.author + quote.text}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.28, delay: 0.05, ease: [0.16, 1, 0.3, 1] }}
            className="text-xs sm:text-sm font-bold uppercase
              tracking-[0.18em] sm:tracking-[0.22em]
              text-gray-500 dark:text-white/45
              mb-4 sm:mb-5"
          >
            — {quote.author}
          </motion.p>
        </AnimatePresence>

        {/* Category badge */}
        {quote.category && (
          <AnimatePresence mode="wait">
            <motion.div
              key={quote.category}
              initial={{ opacity: 0, scale: 0.85 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.22, delay: 0.08 }}
              className="inline-flex"
            >
              <span
                className="px-3 sm:px-4 py-1 sm:py-1.5 rounded-full
                  text-[9px] sm:text-[10px] font-black uppercase tracking-[0.18em] sm:tracking-[0.2em]
                  border transition-all duration-500"
                style={{
                  color,
                  borderColor: `${color}40`,
                  background: `${color}12`,
                }}
              >
                {quote.category}
              </span>
            </motion.div>
          </AnimatePresence>
        )}
      </motion.div>
    </div>
  )
}
