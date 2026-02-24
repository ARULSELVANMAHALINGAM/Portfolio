import { Section } from '../components/layout/Section'
import { CERTIFICATIONS } from '../utils/constants'
import { useTilt } from '../hooks/useTilt'
import { motion } from 'framer-motion'

function CertificationCard({ title, index }: { title: string; index: number }) {
  const tiltRef = useTilt<HTMLDivElement>({ max: 10, glare: true })

  return (
    <motion.div
      ref={tiltRef}
      initial={{ opacity: 0, y: 20, scale: 0.96 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.05, duration: 0.4 }}
      className="glass-panel group relative overflow-hidden rounded-2xl p-4"
    >
      <div className="pointer-events-none absolute inset-0 bg-gradient-neon opacity-0 transition-opacity duration-300 group-hover:opacity-40" />
      <div className="relative flex flex-col gap-2 text-sm text-slate-200">
        <p className="font-semibold text-slate-50">{title}</p>
        <p className="text-xs text-slate-400">
          Validates strong foundations and continued learning in core computer
          science and cybersecurity topics.
        </p>
      </div>
    </motion.div>
  )
}

export function Certifications() {
  return (
    <Section
      id="certifications"
      eyebrow="Certifications"
      title="Continuous learning and upskilling"
      description="Select industry-recognized certifications that strengthen foundations in interfaces, cybersecurity, and AI."
    >
      <div className="grid gap-4 md:grid-cols-3">
        {CERTIFICATIONS.map((item, idx) => (
          <CertificationCard key={item} title={item} index={idx} />
        ))}
      </div>
    </Section>
  )
}


