import { useState, useCallback, useMemo } from 'react'
import { quotes as localQuotes } from '../data/quotes'
import { fetchRandomQuote } from '../utils/api'

const colors = ['#a855f7', '#ec4899', '#f97316', '#06b6d4', '#22c55e', '#f59e0b', '#6366f1']

const pickColor = (exclude) => {
  const opts = colors.filter(c => c !== exclude)
  return opts[Math.floor(Math.random() * opts.length)]
}

const getInitialQuote = () => fetchRandomQuote('All') || localQuotes[0]

export function useQuotes() {
  const [category, setCategory] = useState('All')
  const [currentQuote, setCurrentQuote] = useState(getInitialQuote)
  const [currentColor, setCurrentColor] = useState(() => colors[0])

  const filteredQuotes = useMemo(
    () => category === 'All' ? localQuotes : localQuotes.filter(q => q.category === category),
    [category]
  )

  const getRandomQuote = useCallback(() => {
    const next = fetchRandomQuote(category, currentQuote)
    if (next) {
      setCurrentQuote(next)
      setCurrentColor(c => pickColor(c))
    }
  }, [category, currentQuote])

  const changeCategory = useCallback((newCategory) => {
    setCategory(newCategory)
    const next = fetchRandomQuote(newCategory, currentQuote)
    if (next) {
      setCurrentQuote(next)
      setCurrentColor(c => pickColor(c))
    }
  }, [currentQuote])

  return {
    currentQuote,
    currentColor,
    isLoading: false,
    category,
    filteredQuotes,
    totalInCategory: filteredQuotes.length,
    getRandomQuote,
    changeCategory,
  }
}
