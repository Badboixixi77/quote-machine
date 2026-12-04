import { lazy, Suspense } from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Layout from './components/Layout'
import Toast from './components/Toast'
import HomePage from './pages/HomePage'
import { useTheme } from './hooks/useTheme'
import { useFavorites } from './hooks/useFavorites'
import { useToast } from './hooks/useToast'

// Lazy-load secondary pages — they won't be bundled into the initial JS chunk
const FavoritesPage = lazy(() => import('./pages/FavoritesPage'))
const AboutPage     = lazy(() => import('./pages/AboutPage'))

function AppContent() {
  const { theme, toggleTheme } = useTheme()
  const { favorites, isFavorite, toggleFavorite, removeFavorite } = useFavorites()
  const { toast, showToast, hideToast } = useToast()

  const handleToggleFavorite = (quote) => {
    const added = toggleFavorite(quote)
    showToast(added ? 'Added to favorites!' : 'Removed from favorites', added ? 'success' : 'error')
  }

  return (
    <Layout theme={theme} onToggleTheme={toggleTheme}>
      <Routes>
        <Route
          path="/"
          element={
            <HomePage
              isFavorite={isFavorite}
              onToggleFavorite={handleToggleFavorite}
              showToast={showToast}
            />
          }
        />
        <Route
          path="/favorites"
          element={
            <Suspense fallback={<PageLoader />}>
              <FavoritesPage
                favorites={favorites}
                onRemove={removeFavorite}
                showToast={showToast}
              />
            </Suspense>
          }
        />
        <Route
          path="/about"
          element={
            <Suspense fallback={<PageLoader />}>
              <AboutPage />
            </Suspense>
          }
        />
      </Routes>
      <Toast toast={toast} onClose={hideToast} />
    </Layout>
  )
}

function PageLoader() {
  return (
    <div className="flex items-center justify-center py-24">
      <div className="w-8 h-8 rounded-full border-2 border-violet-500/30 border-t-violet-500 animate-spin" />
    </div>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  )
}
