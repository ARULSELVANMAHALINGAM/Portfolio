import { motion } from 'framer-motion'
import { FiMoon, FiSun } from 'react-icons/fi'
import { useTheme } from '../hooks/useTheme'

export function ThemeToggle() {
  const { theme, toggleTheme } = useTheme()

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label="Toggle color theme"
      className="relative flex h-9 w-16 items-center rounded-full bg-slate-900/80 p-1 text-xs text-slate-300 shadow-inner shadow-slate-900/60 ring-1 ring-white/10"
    >
      <motion.div
        layout
        transition={{ type: 'spring', stiffness: 400, damping: 30 }}
        className={`absolute h-7 w-7 rounded-full bg-gradient-to-br from-accent-blue to-accent-purple shadow-neon-blue ${
          theme === 'dark' ? 'left-1' : 'right-1'
        }`}
      />
      <div className="relative flex w-full items-center justify-between px-1">
        <FiMoon
          size={14}
          className={theme === 'dark' ? 'text-white' : 'text-slate-500'}
        />
        <FiSun
          size={14}
          className={theme === 'light' ? 'text-yellow-300' : 'text-slate-500'}
        />
      </div>
    </button>
  )
}


