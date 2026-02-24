import { motion } from 'framer-motion'
import { SiReact, SiSpringboot, SiNodedotjs, SiMysql, SiPython, SiAmazon } from 'react-icons/si'

const ICONS = [
  { Icon: SiReact, color: '#38bdf8', x: -120, y: -80, delay: 0 },
  { Icon: SiSpringboot, color: '#22c55e', x: 110, y: -60, delay: 0.15 },
  { Icon: SiNodedotjs, color: '#22c55e', x: -150, y: 60, delay: 0.3 },
  { Icon: SiMysql, color: '#0ea5e9', x: 140, y: 80, delay: 0.45 },
  { Icon: SiPython, color: '#eab308', x: -10, y: -130, delay: 0.6 },
  { Icon: SiAmazon, color: '#f97316', x: 20, y: 120, delay: 0.75 },
]

export function FloatingTechIcons() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 -z-0 hidden md:block"
    >
      {ICONS.map(({ Icon, color, x, y, delay }, index) => (
        <motion.div
          key={index}
          initial={{ opacity: 0, scale: 0.6, x, y }}
          animate={{
            opacity: 0.9,
            scale: [1, 1.08, 1],
            y: [y, y - 10, y],
          }}
          transition={{
            delay,
            duration: 6,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          className="absolute"
        >
          <div className="glass-panel flex h-12 w-12 items-center justify-center rounded-2xl border border-white/10 bg-slate-900/70 shadow-neon-blue">
            <Icon size={26} style={{ color }} />
          </div>
        </motion.div>
      ))}
    </div>
  )
}


