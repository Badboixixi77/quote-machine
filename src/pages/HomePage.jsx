import { useEffect, useCallback } from 'react'
import QuoteCard from '../components/QuoteCard'
import ButtonGroup from '../components/ButtonGroup'
import CategoryFilter from '../components/CategoryFilter'
import { useQuotes } from '../hooks/useQuotes'
import { shareQuote } from '../utils/share'

export default function HomePage({ isFavorite, onToggleFavorite, showToast }) {
  const { currentQuote, currentColor, category, getRandomQuote, changeCategory } = useQuotes()

  const handleShare = useCallback(async () => {
    const result = await shareQuote(currentQuote, window.location.href)
    if (result.success && !result.cancelled && result.method === 'clipboard') {
      showToast('Quote copied to clipboard!')
    }
  }, [currentQuote, showToast])

  useEffect(() => {
    const handler = (e) => {
      if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return
      if (e.code === 'Space' || e.code === 'Enter') { e.preventDefault(); getRandomQuote() }
      if (e.key === 'f' || e.key === 'F') onToggleFavorite(currentQuote)
    }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [getRandomQuote, onToggleFavorite, currentQuote])

  return (
    <div className="w-full flex flex-col items-center">
      <CategoryFilter activeCategory={category} onChange={changeCategory} />
      <QuoteCard quote={currentQuote} color={currentColor} />
      <ButtonGroup
        quote={currentQuote}
        color={currentColor}
        onNewQuote={getRandomQuote}
        onShare={handleShare}
        isFavorite={isFavorite(currentQuote)}
        onToggleFavorite={() => onToggleFavorite(currentQuote)}
      />

      <div className="mt-6 sm:mt-8 flex flex-col items-center gap-3">
        <div className="flex items-center gap-2 text-xs text-gray-400 dark:text-gray-500 font-medium tracking-wide">
          <span className="relative flex h-1.5 w-1.5">
            <span className="animate-ping absolute inset-0 rounded-full bg-emerald-400 opacity-60" />
            <span className="relative flex h-1.5 w-1.5 rounded-full bg-emerald-500" />
          </span>
          <span>Endless quotes · local + live</span>
        </div>
        <div className="hidden md:flex items-center gap-5 text-[11px] text-gray-400 dark:text-gray-600">
          <Kbd k="Space" label="New quote" />
          <Kbd k="F"     label="Favorite"  />
        </div>
      </div>
    </div>
  )
}

function Kbd({ k, label }) {
  return (
    <span className="flex items-center gap-1.5">
      <kbd className="px-2 py-1 rounded-lg
        bg-gray-100 dark:bg-white/5
        border border-gray-200 dark:border-white/10
        text-gray-500 dark:text-gray-500 font-mono text-[10px] shadow-sm">
        {k}
      </kbd>
      <span className="text-gray-400 dark:text-gray-600">{label}</span>
    </span>
  )
}
