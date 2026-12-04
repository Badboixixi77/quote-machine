import { motion } from 'framer-motion'
import { FiSun, FiMoon } from 'react-icons/fi'

export default function ThemeToggle({ theme, onToggle }) {
  const isDark = theme === 'dark'

  return (
    <motion.button
      onClick={onToggle}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.88 }}
      className="relative w-10 h-10 rounded-xl flex items-center justify-center
        bg-gray-100 dark:bg-white/8
        border border-gray-200 dark:border-white/12
        text-gray-600 dark:text-gray-300
        hover:text-gray-900 dark:hover:text-white
        hover:bg-gray-200 dark:hover:bg-white/15
        hover:border-gray-300 dark:hover:border-white/20
        shadow-sm transition-colors duration-200"
      aria-label={`Switch to ${isDark ? 'light' : 'dark'} mode`}
    >
      <motion.div
        key={theme}
        initial={{ rotate: -90, opacity: 0, scale: 0.5 }}
        animate={{ rotate: 0, opacity: 1, scale: 1 }}
        transition={{ type: 'spring', stiffness: 300, damping: 20 }}
      >
        {isDark ? <FiMoon className="w-4 h-4" /> : <FiSun className="w-4 h-4" />}
      </motion.div>
    </motion.button>
  )
}
