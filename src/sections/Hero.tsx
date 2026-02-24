import { motion } from 'framer-motion'
import { FiDownloadCloud } from 'react-icons/fi'
import { PROFILE, HERO_ROLES } from '../utils/constants'
import { useTypedText } from '../hooks/useTypedText'
import { FloatingTechIcons } from '../components/FloatingTechIcons'
import { HeroParticles } from '../components/HeroParticles'

export function Hero() {
  const typedRef = useTypedText(HERO_ROLES)

  const handleScrollTo = (id: string) => {
    const el = document.getElementById(id)
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  return (
    <section
      id="hero"
      className="relative flex min-h-screen items-center overflow-hidden"
      aria-label="Hero"
    >
      <HeroParticles />
      <div className="pointer-events-none absolute inset-0 bg-gradient-radial opacity-80" />

      <div className="relative mx-auto flex max-w-6xl flex-col gap-10 px-4 pt-24 md:flex-row md:items-center md:pt-28">
        <div className="flex-1 space-y-6">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 rounded-full border border-accent-blue/40 bg-slate-950/70 px-3 py-1 text-[11px] text-slate-200 shadow-neon-blue"
          >
            <span className="relative flex h-5 w-5 items-center justify-center rounded-full bg-gradient-to-tr from-accent-blue to-accent-purple text-[10px]">
              AI
            </span>
            Building intelligent, real-world systems.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.7 }}
            className="space-y-4"
          >
            <h1 className="text-3xl font-semibold tracking-tight text-slate-50 sm:text-4xl md:text-5xl">
              Hi, I&apos;m{' '}
              <span className="gradient-text">{PROFILE.name}</span>
            </h1>
            <p className="text-sm font-medium text-accent-blue md:text-base">
              <span ref={typedRef} aria-label={PROFILE.role} />
            </p>
            <p className="max-w-xl text-sm text-slate-300 md:text-base">
              {PROFILE.tagline}. With a CGPA of {PROFILE.cgpa}, I love crafting
              scalable full stack applications and AI solutions that deliver
              measurable impact.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.7 }}
            className="flex flex-wrap items-center gap-3"
          >
            <button
              type="button"
              className="btn-primary text-xs"
              onClick={() => handleScrollTo('projects')}
            >
              View Projects
            </button>
            <button
              type="button"
              className="btn-outline text-xs"
              onClick={() => handleScrollTo('contact')}
            >
              Contact Me
            </button>
            <a
              href="#"
              className="inline-flex items-center gap-2 text-xs text-slate-300 hover:text-accent-blue"
            >
              <FiDownloadCloud size={14} />
              Download Resume
            </a>
          </motion.div>

          <div className="mt-4 flex flex-wrap gap-4 text-[11px] text-slate-400">
            <div>
              <p className="text-xs font-semibold text-slate-100">
                Java Full Stack · AI · ML
              </p>
              <p>Spring Boot · React · Node.js · MySQL · AWS</p>
            </div>
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.15, duration: 0.7 }}
          className="relative flex flex-1 justify-center md:justify-end"
        >
          <div className="relative h-64 w-64 overflow-hidden rounded-3xl border border-accent-blue/50 bg-slate-900/80 p-1 shadow-neon-blue md:h-72 md:w-72">
            <div className="absolute inset-0 bg-gradient-neon opacity-40 blur-xl" />
            <div className="relative flex h-full w-full items-center justify-center rounded-3xl bg-slate-950/80">
              {/* Profile image placeholder: save your photo as /profile.jpg in public */}
              <img
                src="/profile.jpg"
                alt={`${PROFILE.name} portrait`}
                className="h-full w-full rounded-2xl object-cover"
              />
            </div>
          </div>
        </motion.div>
      </div>

      <FloatingTechIcons />
    </section>
  )
}


