import { motion } from 'framer-motion'

interface SkillBarProps {
  label: string
  index: number
}

export function SkillBar({ label, index }: SkillBarProps) {
  const progress = 70 + (index % 3) * 10

  return (
    <div className="space-y-1">
      <div className="flex items-center justify-between text-xs text-slate-300">
        <span>{label}</span>
        <span className="text-slate-500">{progress}%</span>
      </div>
      <div className="h-1.5 overflow-hidden rounded-full bg-slate-800/80">
        <motion.div
          initial={{ width: 0 }}
          whileInView={{ width: `${progress}%` }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 + index * 0.04, duration: 0.7 }}
          className="h-full rounded-full bg-gradient-to-r from-accent-blue to-accent-purple shadow-neon-blue"
        />
      </div>
    </div>
  )
}


