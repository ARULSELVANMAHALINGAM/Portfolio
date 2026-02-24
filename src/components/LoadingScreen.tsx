import { motion, AnimatePresence } from 'framer-motion'
import { useEffect, useState } from 'react'

interface LoadingScreenProps {
  minimumDurationMs?: number
}

export function LoadingScreen({ minimumDurationMs = 1200 }: LoadingScreenProps) {
  const [visible, setVisible] = useState(true)

  useEffect(() => {
    const timer = setTimeout(() => setVisible(false), minimumDurationMs)
    return () => clearTimeout(timer)
  }, [minimumDurationMs])

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-background-dark"
        >
          <div className="relative flex flex-col items-center gap-4">
            <div className="relative h-20 w-20">
              <motion.div
                className="absolute inset-0 rounded-full border-2 border-accent-blue/40"
                animate={{ rotate: 360 }}
                transition={{ duration: 1.2, repeat: Infinity, ease: 'linear' }}
              />
              <motion.div
                className="absolute inset-3 rounded-full border-2 border-accent-purple/60 border-t-transparent"
                animate={{ rotate: -360 }}
                transition={{ duration: 1.4, repeat: Infinity, ease: 'linear' }}
              />
              <div className="absolute inset-6 rounded-full bg-gradient-neon opacity-70 blur-md" />
              <div className="relative flex h-full w-full items-center justify-center text-xs font-semibold tracking-[0.15em] text-slate-100">
                ARUL
              </div>
            </div>
            <p className="text-xs text-slate-400">
              Booting portfolio <span className="text-accent-blue">AI</span>{' '}
              experience...
            </p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}


