import { motion, AnimatePresence } from 'framer-motion'
import { FiTrash2, FiHeart, FiTwitter } from 'react-icons/fi'
import { getTweetUrl } from '../utils/share'

export default function FavoritesPage({ favorites, onRemove, showToast }) {
  if (favorites.length === 0) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center py-16 sm:py-24 px-4"
      >
        <motion.div
          animate={{ y: [0, -8, 0] }}
          transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
          className="w-16 h-16 sm:w-20 sm:h-20 mx-auto mb-5 rounded-2xl sm:rounded-3xl
            bg-gray-100 dark:bg-white/[0.05]
            border border-gray-200 dark:border-white/10
            flex items-center justify-center"
        >
          <FiHeart className="w-6 h-6 sm:w-8 sm:h-8 text-gray-300 dark:text-gray-600" />
        </motion.div>
        <h2 className="text-lg sm:text-xl font-black text-gray-500 dark:text-white/70 mb-2 tracking-tight">
          No favorites yet
        </h2>
        <p className="text-sm text-gray-400 dark:text-gray-600 max-w-xs mx-auto leading-relaxed">
          Tap the heart on any quote to save it here. Stored in your browser.
        </p>
      </motion.div>
    )
  }

  return (
    <div className="w-full max-w-3xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-6 sm:mb-10"
      >
        <h2 className="text-2xl sm:text-3xl font-black text-gray-900 dark:text-white tracking-tight mb-1.5">
          Your Favorites
        </h2>
        <p className="text-xs sm:text-sm text-gray-400 dark:text-gray-500">
          {favorites.length} quote{favorites.length !== 1 ? 's' : ''} saved
        </p>
      </motion.div>

      <div className="flex flex-col gap-3 sm:gap-4">
        <AnimatePresence mode="popLayout">
          {favorites.map((quote, i) => (
            <motion.div
              key={quote.text + quote.author}
              layout
              initial={{ opacity: 0, y: 16, scale: 0.97 }}
              animate={{ opacity: 1, y: 0,  scale: 1 }}
              exit={{ opacity: 0, x: -60, scale: 0.93, filter: 'blur(4px)' }}
              transition={{ duration: 0.28, delay: i * 0.03 }}
              className="group relative card-shine rounded-2xl p-5 sm:p-7
                bg-white/90 dark:bg-white/[0.045]
                backdrop-blur-xl
                border border-gray-200/80 dark:border-white/[0.08]
                shadow-[0_2px_16px_rgba(0,0,0,0.06)] dark:shadow-[0_8px_32px_rgba(0,0,0,0.3)]
                hover:border-gray-300 dark:hover:border-white/15
                hover:shadow-[0_4px_24px_rgba(0,0,0,0.1)] dark:hover:bg-white/[0.065]
                transition-all duration-300"
            >
              <p className="font-serif text-base sm:text-lg md:text-xl
                text-gray-800 dark:text-white/85 leading-relaxed mb-2.5 pr-16 sm:pr-0">
                "{quote.text}"
              </p>
              <p className="text-[11px] sm:text-xs font-bold uppercase tracking-[0.16em]
                text-gray-400 dark:text-white/35">
                — {quote.author}
              </p>
              {quote.category && (
                <span className="inline-block mt-2.5 px-3 py-1 rounded-full
                  text-[9px] sm:text-[10px] font-black uppercase tracking-widest
                  bg-gray-100 dark:bg-white/5
                  text-gray-400 dark:text-white/30
                  border border-gray-200 dark:border-white/10">
                  {quote.category}
                </span>
              )}

              {/* Action buttons — always visible on mobile, hover on desktop */}
              <div className="absolute top-4 right-4 flex gap-1.5
                sm:opacity-0 sm:group-hover:opacity-100 transition-opacity duration-200">
                <a
                  href={getTweetUrl(quote)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-8 h-8 rounded-xl flex items-center justify-center
                    bg-gray-100 dark:bg-white/5
                    border border-gray-200 dark:border-white/10
                    text-gray-400 dark:text-gray-500
                    hover:text-sky-500 hover:bg-sky-50 hover:border-sky-200
                    dark:hover:text-sky-400 dark:hover:bg-sky-500/10 dark:hover:border-sky-500/20
                    active:scale-90 transition-all duration-200 touch-manipulation"
                  aria-label="Tweet this quote"
                >
                  <FiTwitter className="w-3.5 h-3.5" />
                </a>
                <button
                  onClick={() => { onRemove(quote); showToast('Removed from favorites', 'error') }}
                  className="w-8 h-8 rounded-xl flex items-center justify-center
                    bg-gray-100 dark:bg-white/5
                    border border-gray-200 dark:border-white/10
                    text-gray-400 dark:text-gray-500
                    hover:text-rose-500 hover:bg-rose-50 hover:border-rose-200
                    dark:hover:text-rose-400 dark:hover:bg-rose-500/10 dark:hover:border-rose-500/20
                    active:scale-90 transition-all duration-200 touch-manipulation"
                  aria-label="Remove from favorites"
                >
                  <FiTrash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </div>
  )
}
