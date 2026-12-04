import { motion } from 'framer-motion'
import { FiRefreshCw, FiTwitter, FiShare2, FiHeart } from 'react-icons/fi'
import { FaHeart } from 'react-icons/fa'
import { getTweetUrl } from '../utils/share'

/* ── Ghost action button ── */
function GhostBtn({ onClick, href, color, icon: Icon, label, children }) {
  const baseClass = `
    flex items-center justify-center gap-1.5
    h-11 sm:h-auto px-0 sm:px-5 sm:py-3
    rounded-2xl text-xs sm:text-sm font-semibold
    border transition-all duration-200 select-none
    active:scale-95 touch-manipulation
    min-w-[52px] sm:min-w-0 flex-1 sm:flex-none
  `
  const style = {
    color,
    borderColor: `${color}35`,
    background: `${color}08`,
  }

  const content = (
    <>
      <Icon className="w-4 h-4 flex-shrink-0" />
      {/* Text hidden on very small screens, shown sm+ */}
      {children && <span className="hidden xs:inline sm:inline">{children}</span>}
    </>
  )

  if (href) {
    return (
      <motion.a
        href={href} target="_blank" rel="noopener noreferrer"
        whileHover={{ scale: 1.04, y: -1 }} whileTap={{ scale: 0.94 }}
        className={baseClass} style={style} aria-label={label}
      >
        {content}
      </motion.a>
    )
  }
  return (
    <motion.button
      onClick={onClick}
      whileHover={{ scale: 1.04, y: -1 }} whileTap={{ scale: 0.94 }}
      className={baseClass} style={style} aria-label={label}
    >
      {content}
    </motion.button>
  )
}

export default function ButtonGroup({ quote, color, onNewQuote, onShare, isFavorite, onToggleFavorite }) {
  return (
    <div className="w-full max-w-3xl mx-auto mt-5 sm:mt-8 flex flex-col gap-3 sm:gap-4">

      {/* ── Primary CTA: full width on mobile, auto on desktop ── */}
      <motion.button
        id="new-quote"
        onClick={onNewQuote}
        whileHover={{ scale: 1.02, y: -1 }}
        whileTap={{ scale: 0.97 }}
        className="w-full inline-flex items-center justify-center gap-2.5
          h-12 sm:h-auto sm:py-3.5 px-6 rounded-2xl
          text-sm font-black text-white
          transition-all duration-300 relative overflow-hidden select-none
          touch-manipulation"
        style={{
          background: `linear-gradient(135deg, ${color}, ${color}bb)`,
          boxShadow: `0 6px 24px ${color}45, 0 2px 8px ${color}25`,
        }}
      >
        <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent
          -translate-x-full hover:translate-x-full transition-transform duration-700 pointer-events-none" />
        <FiRefreshCw className="w-4 h-4 flex-shrink-0" />
        <span>New Quote</span>
      </motion.button>

      {/* ── Secondary actions: 3 equal columns on mobile ── */}
      <div className="flex gap-2 sm:gap-2.5 w-full">
        <GhostBtn
          href={getTweetUrl(quote)}
          color={color}
          icon={FiTwitter}
          label="Tweet this quote"
        >
          Tweet
        </GhostBtn>

        <GhostBtn
          onClick={onShare}
          color={color}
          icon={FiShare2}
          label="Share this quote"
        >
          Share
        </GhostBtn>

        {/* Favorite — special styling */}
        <motion.button
          onClick={onToggleFavorite}
          whileHover={{ scale: 1.04, y: -1 }}
          whileTap={{ scale: 0.94 }}
          className="flex-1 sm:flex-none flex items-center justify-center gap-1.5
            h-11 sm:h-auto sm:px-5 sm:py-3
            rounded-2xl text-xs sm:text-sm font-semibold border
            transition-all duration-200 select-none touch-manipulation
            min-w-[52px]"
          style={{
            color:        isFavorite ? '#f43f5e' : color,
            borderColor:  isFavorite ? '#f43f5e35' : `${color}35`,
            background:   isFavorite ? '#f43f5e10' : `${color}08`,
          }}
          aria-label={isFavorite ? 'Remove from favorites' : 'Add to favorites'}
        >
          <AnimatedHeart isFavorite={isFavorite} />
          <span className="hidden xs:inline sm:inline">
            {isFavorite ? 'Saved' : 'Save'}
          </span>
        </motion.button>
      </div>
    </div>
  )
}

function AnimatedHeart({ isFavorite }) {
  return (
    <motion.span
      key={String(isFavorite)}
      initial={{ scale: 0.5, rotate: -15 }}
      animate={{ scale: 1, rotate: 0 }}
      transition={{ type: 'spring', stiffness: 400, damping: 15 }}
      className="flex-shrink-0"
    >
      {isFavorite
        ? <FaHeart className="w-4 h-4" />
        : <FiHeart className="w-4 h-4" />
      }
    </motion.span>
  )
}
