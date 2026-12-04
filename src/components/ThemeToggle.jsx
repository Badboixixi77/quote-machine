import { motion } from 'framer-motion'
import { FiSun, FiMoon } from 'react-icons/fi'

export default function ThemeToggle({ theme, onToggle }) {
  return (
    <motion.button
      onClick={onToggle}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.88 }}
      className="relative w-10 h-10 rounded-xl flex items-center justify-center
        bg-white/8 border border-white/12 text-gray-300
        hover:text-white hover:bg-white/15 hover:border-white/20
        transition-colors duration-200 shadow-lg"
      aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
    >
      <motion.div
        key={theme}
        initial={{ rotate: -90, opacity: 0, scale: 0.5 }}
        animate={{ rotate: 0, opacity: 1, scale: 1 }}
        transition={{ type: 'spring', stiffness: 300, damping: 20 }}
      >
        {theme === 'dark' ? <FiMoon className="w-4 h-4" /> : <FiSun className="w-4 h-4" />}
      </motion.div>
    </motion.button>
  )
}
