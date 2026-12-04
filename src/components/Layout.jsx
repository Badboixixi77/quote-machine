import { Link, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { FiHeart, FiHome, FiInfo } from 'react-icons/fi'
import ThemeToggle from './ThemeToggle'

const navItems = [
  { path: '/',          label: 'Home',      icon: FiHome  },
  { path: '/favorites', label: 'Favorites', icon: FiHeart },
  { path: '/about',     label: 'About',     icon: FiInfo  },
]

export default function Layout({ children, theme, onToggleTheme }) {
  const location = useLocation()

  return (
    <div className="noise relative min-h-[100dvh] flex flex-col overflow-x-hidden
      bg-white dark:bg-[#07080f]
      text-gray-900 dark:text-white
      transition-colors duration-300">

      {/* ── Mesh gradient background ── */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden" aria-hidden>
        {/* dark orbs */}
        <div className="hidden dark:block animate-mesh absolute -top-32 -left-32
          w-[400px] h-[400px] sm:w-[600px] sm:h-[600px] rounded-full
          bg-[radial-gradient(circle,rgba(139,92,246,0.18)_0%,transparent_70%)]" />
        <div className="hidden dark:block animate-mesh absolute -bottom-40 -right-40
          w-[400px] h-[400px] sm:w-[700px] sm:h-[700px] rounded-full
          bg-[radial-gradient(circle,rgba(236,72,153,0.14)_0%,transparent_70%)]"
          style={{ animationDelay: '-4s', animationDirection: 'reverse' }} />
        <div className="hidden dark:block animate-mesh absolute top-1/2 left-1/2
          -translate-x-1/2 -translate-y-1/2
          w-[300px] h-[300px] sm:w-[500px] sm:h-[500px] rounded-full
          bg-[radial-gradient(circle,rgba(6,182,212,0.08)_0%,transparent_70%)]"
          style={{ animationDelay: '-8s' }} />
        {/* light orbs */}
        <div className="block dark:hidden animate-mesh absolute -top-32 -left-32
          w-[400px] h-[400px] sm:w-[600px] sm:h-[600px] rounded-full
          bg-[radial-gradient(circle,rgba(139,92,246,0.08)_0%,transparent_70%)]" />
        <div className="block dark:hidden animate-mesh absolute -bottom-40 -right-40
          w-[400px] h-[400px] sm:w-[700px] sm:h-[700px] rounded-full
          bg-[radial-gradient(circle,rgba(236,72,153,0.07)_0%,transparent_70%)]"
          style={{ animationDelay: '-4s', animationDirection: 'reverse' }} />
        {/* grid */}
        <div className="absolute inset-0 opacity-[0.03] dark:opacity-[0.025]"
          style={{
            backgroundImage: `linear-gradient(rgba(0,0,0,0.5) 1px, transparent 1px),
                              linear-gradient(90deg, rgba(0,0,0,0.5) 1px, transparent 1px)`,
            backgroundSize: '50px 50px',
          }} />
      </div>

      {/* ── Top nav ── */}
      <nav className="relative z-20 flex items-center justify-between
        px-4 sm:px-6 lg:px-8 py-4 sm:py-5 max-w-5xl w-full mx-auto">

        <Link to="/" className="group flex items-center gap-2.5 flex-shrink-0">
          <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-xl
            bg-gradient-to-br from-violet-500 via-purple-500 to-pink-500
            flex items-center justify-center
            shadow-lg shadow-purple-500/30
            group-hover:shadow-purple-500/50 transition-shadow duration-300">
            <span className="text-white font-black text-sm sm:text-base">Q</span>
          </div>
          <span className="text-base sm:text-lg font-black tracking-tight
            text-gray-900 dark:text-white">
            Quote<span className="bg-gradient-to-r from-violet-500 to-pink-500
              bg-clip-text text-transparent">Machine</span>
          </span>
        </Link>

        <div className="flex items-center gap-0.5 sm:gap-1">
          {navItems.map(({ path, label, icon: Icon }) => {
            const active = location.pathname === path
            return (
              <motion.div key={path} whileTap={{ scale: 0.93 }}>
                <Link
                  to={path}
                  className={`relative flex items-center gap-1.5
                    px-2.5 sm:px-3 py-2 rounded-xl
                    text-xs sm:text-sm font-semibold
                    ${active
                      ? 'text-gray-900 dark:text-white'
                      : 'text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white'
                    }`}
                >
                  {active && (
                    <motion.div
                      layoutId="navActive"
                      className="absolute inset-0 rounded-xl
                        bg-gray-100 dark:bg-white/10
                        border border-gray-200 dark:border-white/15"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    />
                  )}
                  <Icon className="relative w-4 h-4 flex-shrink-0" />
                  <span className={`relative ${active ? 'inline' : 'hidden sm:inline'}`}>
                    {label}
                  </span>
                </Link>
              </motion.div>
            )
          })}
          <div className="ml-1 sm:ml-2">
            <ThemeToggle theme={theme} onToggle={onToggleTheme} />
          </div>
        </div>
      </nav>

      {/* ── Main content ── */}
      <main className="relative z-10 flex-1 flex flex-col items-center justify-center
        px-3 sm:px-6 lg:px-8 pb-20 sm:pb-16 pt-2 sm:pt-4 w-full">
        <AnimatePresence mode="wait">
          <motion.div
            key={location.pathname}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            className="w-full max-w-5xl mx-auto flex flex-col items-center"
          >
            {children}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* ── Bottom tab bar (mobile only) ── */}
      <div className="fixed bottom-0 inset-x-0 z-30 sm:hidden
        border-t border-gray-200 dark:border-white/[0.08]
        bg-white/90 dark:bg-[rgba(7,8,15,0.9)] backdrop-blur-2xl">
        <div className="flex items-stretch h-16 max-w-sm mx-auto">
          {navItems.map(({ path, label, icon: Icon }) => {
            const active = location.pathname === path
            return (
              <Link key={path} to={path}
                className="flex-1 flex flex-col items-center justify-center gap-1
                  transition-colors duration-150 active:opacity-70">
                <div className={`p-1.5 rounded-xl transition-all duration-200
                  ${active ? 'bg-gradient-to-br from-violet-500/15 to-pink-500/15' : ''}`}>
                  <Icon className={`w-5 h-5 transition-colors duration-200
                    ${active
                      ? 'text-violet-500 dark:text-violet-400'
                      : 'text-gray-400 dark:text-gray-500'}`} />
                </div>
                <span className={`text-[10px] font-bold tracking-wide transition-colors duration-200
                  ${active
                    ? 'text-violet-500 dark:text-violet-400'
                    : 'text-gray-400 dark:text-gray-600'}`}>
                  {label}
                </span>
              </Link>
            )
          })}
        </div>
        <div style={{ height: 'env(safe-area-inset-bottom)' }} />
      </div>

      {/* ── Footer (desktop only) ── */}
      <footer className="hidden sm:block relative z-10 text-center py-5
        text-xs text-gray-400 dark:text-gray-700 font-medium tracking-wide">
        crafted with obsession · Quote Machine
      </footer>
    </div>
  )
}
