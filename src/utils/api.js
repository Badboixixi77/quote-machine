// Quote service — local-first for instant display, background API enrichment
// ZenQuotes is the only free public quotes API with CORS enabled and reliable uptime.

import { quotes as localQuotes } from '../data/quotes'

const API_TIMEOUT = 4000

// In-memory pool of API-fetched quotes to avoid repeat network calls
let apiPool = []
let isFetching = false

async function fetchFromZenQuotes() {
  if (isFetching) return
  isFetching = true
  try {
    const res = await fetch('https://zenquotes.io/api/quotes', {
      signal: AbortSignal.timeout(API_TIMEOUT),
    })
    if (res.ok) {
      const data = await res.json()
      if (Array.isArray(data)) {
        const mapped = data
          .filter(q => q.q && q.q !== '[zen]' && q.a)
          .map(q => ({
            text: q.q.trim(),
            author: q.a.trim(),
            category: 'Life',
          }))
        // Merge into pool, deduplicate by text
        const existing = new Set(apiPool.map(q => q.text))
        mapped.forEach(q => { if (!existing.has(q.text)) apiPool.push(q) })
      }
    }
  } catch {
    // Network unavailable — silently fall back to local quotes
  } finally {
    isFetching = false
  }
}

// Kick off a background fetch immediately so the pool is ready fast
fetchFromZenQuotes()

const shownTexts = new Set()

function pickLocalQuote(category, exclude) {
  const pool = category === 'All'
    ? localQuotes
    : localQuotes.filter(q => q.category === category)
  if (!pool.length) return localQuotes[Math.floor(Math.random() * localQuotes.length)]

  // Prefer unseen quotes; if all seen, reset
  let unseen = pool.filter(q => !shownTexts.has(q.text) && q.text !== exclude?.text)
  if (!unseen.length) {
    shownTexts.clear()
    unseen = pool.filter(q => q.text !== exclude?.text)
  }
  return unseen[Math.floor(Math.random() * unseen.length)]
}

function pickApiQuote(category, exclude) {
  if (!apiPool.length) return null
  let pool = apiPool.filter(q => q.text !== exclude?.text && !shownTexts.has(q.text))
  if (!pool.length) pool = apiPool.filter(q => q.text !== exclude?.text)
  if (!pool.length) return null
  return pool[Math.floor(Math.random() * pool.length)]
}

/**
 * Returns a quote instantly from local data, optionally from the API pool
 * if quotes have already been prefetched. Never waits on a network request.
 */
export function fetchRandomQuote(category = 'All', currentQuote = null) {
  // 60% chance to pull from API pool if available (for variety)
  const useApi = apiPool.length > 0 && Math.random() < 0.6
  let quote = useApi ? pickApiQuote(category, currentQuote) : null
  if (!quote) quote = pickLocalQuote(category, currentQuote)

  if (quote) shownTexts.add(quote.text)

  // Refresh the API pool in the background if running low
  if (apiPool.length < 10) fetchFromZenQuotes()

  return quote
}

export function detectCategory(tags = []) {
  if (tags.some(t => ['motivation', 'inspirational', 'success'].includes(t))) return 'Motivational'
  if (tags.some(t => ['philosophy', 'wisdom'].includes(t))) return 'Philosophy'
  if (tags.some(t => ['life', 'future'].includes(t))) return 'Life'
  if (tags.some(t => ['wisdom', 'knowledge', 'learning'].includes(t))) return 'Wisdom'
  if (tags.some(t => ['love', 'friendship'].includes(t))) return 'Love'
  if (tags.some(t => ['humor', 'funny'].includes(t))) return 'Humor'
  return 'Life'
}
