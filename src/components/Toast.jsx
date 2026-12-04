import { motion, AnimatePresence } from 'framer-motion'
import { FiCheck, FiX, FiAlertCircle } from 'react-icons/fi'

export default function Toast({ toast, onClose }) {
  return (
    <AnimatePresence>
      {toast && (
        <motion.div
          key="toast"
          initial={{ opacity: 0, y: 24, scale: 0.92, filter: 'blur(6px)' }}
          animate={{ opacity: 1, y: 0,  scale: 1,    filter: 'blur(0px)' }}
          exit={{    opacity: 0, y: 12,  scale: 0.95, filter: 'blur(4px)' }}
          transition={{ type: 'spring', stiffness: 320, damping: 26 }}
          /* Sits above mobile bottom tab bar (h-16 = 64px) + safe area */
          className="fixed z-50
            bottom-[calc(4rem+env(safe-area-inset-bottom)+8px)]
            sm:bottom-8
            left-4 right-4 sm:left-auto sm:right-auto sm:left-1/2 sm:-translate-x-1/2
            flex items-center gap-3 pl-4 pr-3 py-3.5 rounded-2xl
            border border-white/10 shadow-2xl backdrop-blur-2xl
            text-sm font-semibold text-white
            sm:whitespace-nowrap"
          style={{
            background: toast.type === 'success'
              ? 'linear-gradient(135deg,rgba(34,197,94,0.15),rgba(16,185,129,0.1))'
              : 'linear-gradient(135deg,rgba(244,63,94,0.15),rgba(239,68,68,0.1))',
            borderColor: toast.type === 'success'
              ? 'rgba(34,197,94,0.25)'
              : 'rgba(244,63,94,0.25)',
            boxShadow: toast.type === 'success'
              ? '0 8px 32px rgba(34,197,94,0.2)'
              : '0 8px 32px rgba(244,63,94,0.2)',
          }}
        >
          <span className={`w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0
            ${toast.type === 'success'
              ? 'bg-emerald-500/20 text-emerald-400'
              : 'bg-rose-500/20 text-rose-400'}`}
          >
            {toast.type === 'success'
              ? <FiCheck className="w-3 h-3" strokeWidth={3} />
              : <FiAlertCircle className="w-3 h-3" strokeWidth={3} />
            }
          </span>
          <span className="flex-1 min-w-0">{toast.message}</span>
          <button
            onClick={onClose}
            className="ml-1 w-7 h-7 rounded-xl flex items-center justify-center flex-shrink-0
              text-white/40 hover:text-white/80 hover:bg-white/10
              transition-all duration-150 touch-manipulation"
            aria-label="Dismiss"
          >
            <FiX className="w-3.5 h-3.5" />
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
