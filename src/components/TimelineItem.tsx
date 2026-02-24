import { motion } from 'framer-motion'
import { FiCalendar } from 'react-icons/fi'

interface TimelineItemProps {
  company: string
  role: string
  project: string
  period: string
  responsibilities: string[]
  techStack: string[]
}

export function TimelineItem({
  company,
  role,
  project,
  period,
  responsibilities,
  techStack,
}: TimelineItemProps) {
  return (
    <div className="relative pl-10">
      <div className="absolute left-0 top-1 flex h-full flex-col items-center">
        <span className="relative z-10 flex h-6 w-6 items-center justify-center rounded-full border border-accent-blue/70 bg-slate-950 text-[10px] text-accent-blue shadow-neon-blue">
          <FiCalendar size={12} />
        </span>
        <span className="mt-1 h-full w-px bg-gradient-to-b from-accent-blue/60 to-accent-purple/40" />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7, ease: 'easeOut' }}
        className="glass-panel neon-border relative overflow-hidden rounded-2xl p-5"
      >
        <div className="absolute inset-0 bg-gradient-neon opacity-10" />
        <div className="relative space-y-3">
          <div className="flex flex-wrap items-baseline justify-between gap-3">
            <div>
              <h3 className="text-sm font-semibold text-slate-50">
                {company}
              </h3>
              <p className="mt-0.5 text-xs text-accent-blue">{role}</p>
            </div>
            <div className="text-right text-[11px] text-slate-400">
              <p>{project}</p>
              <p>{period}</p>
            </div>
          </div>

          <ul className="grid gap-1 text-xs text-slate-300">
            {responsibilities.map((item) => (
              <li key={item} className="flex gap-2">
                <span className="mt-[6px] h-1 w-1 rounded-full bg-accent-blue" />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <div className="flex flex-wrap gap-1.5 pt-1">
            {techStack.map((tech) => (
              <span key={tech} className="badge bg-slate-900/80 text-[11px]">
                {tech}
              </span>
            ))}
          </div>
        </div>
      </motion.div>
    </div>
  )
}


