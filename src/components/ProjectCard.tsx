import { motion } from 'framer-motion'
import { useTilt } from '../hooks/useTilt'

interface ProjectCardProps {
  title: string
  description: string
  tech: string[]
  index: number
  github?: string
}

export function ProjectCard({
  title,
  description,
  tech,
  index,
  github,
}: ProjectCardProps) {
  const tiltRef = useTilt<HTMLDivElement>({
    max: 18,
    speed: 800,
  })

  const card = (
    <motion.div
      ref={tiltRef}
      initial={{ opacity: 0, y: 24, scale: 0.96 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ delay: index * 0.05, duration: 0.5, ease: 'easeOut' }}
      className="glass-panel group relative flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-slate-950/70 p-4 shadow-neon-blue"
    >
      <div className="pointer-events-none absolute inset-0 bg-gradient-neon opacity-0 transition-opacity duration-300 group-hover:opacity-40" />
      <div className="relative space-y-2">
        <h3 className="text-sm font-semibold text-slate-50">{title}</h3>
        <p className="text-xs text-slate-300">{description}</p>
        <div className="mt-2 flex flex-wrap gap-1.5">
          {tech.map((item) => (
            <span
              key={item}
              className="badge bg-slate-900/80 text-[10px] text-slate-100"
            >
              {item}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  )

  if (github) {
    return (
      <a
        href={github}
        target="_blank"
        rel="noreferrer"
        className="block no-underline"
      >
        {card}
      </a>
    )
  }

  return card
}


