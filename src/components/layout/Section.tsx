import { motion } from 'framer-motion'
import { type ReactNode } from 'react'

interface SectionProps {
  id: string
  eyebrow?: string
  title?: string
  description?: string
  className?: string
  children: ReactNode
}

export function Section({
  id,
  eyebrow,
  title,
  description,
  children,
  className,
}: SectionProps) {
  return (
    <section
      id={id}
      className={`relative py-16 md:py-24 scroll-mt-20 ${className ?? ''}`}
      aria-label={title ?? id}
    >
      <div className="pointer-events-none absolute inset-0 bg-gradient-radial opacity-60" />
      <div className="relative mx-auto max-w-6xl px-4">
        {(eyebrow || title || description) && (
          <div className="mb-10 max-w-2xl">
            {eyebrow && (
              <p className="section-eyebrow text-accent-blue/80">{eyebrow}</p>
            )}
            {title && (
              <h2 className="section-title gradient-text mb-3">{title}</h2>
            )}
            {description && (
              <p className="text-sm md:text-base text-slate-300">
                {description}
              </p>
            )}
          </div>
        )}

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
        >
          {children}
        </motion.div>
      </div>
    </section>
  )
}


