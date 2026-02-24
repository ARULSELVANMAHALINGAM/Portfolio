import { useState } from 'react'
import { motion } from 'framer-motion'
import { FiMenu, FiX } from 'react-icons/fi'
import { ThemeToggle } from './ThemeToggle'

const NAV_ITEMS = [
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'experience', label: 'Internship' },
  { id: 'projects', label: 'Projects' },
  { id: 'funded', label: 'Funded Project' },
  { id: 'certifications', label: 'Certifications' },
  { id: 'github', label: 'GitHub' },
  { id: 'contact', label: 'Contact' },
]

export function Navbar() {
  const [open, setOpen] = useState(false)

  const handleNavClick = (id: string) => {
    const el = document.getElementById(id)
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
    setOpen(false)
  }

  return (
    <header className="fixed inset-x-0 top-0 z-40">
      <div className="mx-auto max-w-6xl px-4 pt-4">
        <nav className="glass-panel flex items-center justify-between rounded-2xl px-4 py-2">
          <div className="flex items-center gap-2">
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-br from-accent-blue to-accent-purple text-xs font-semibold text-white shadow-neon-blue">
              AS
            </span>
            <div className="leading-tight">
              <p className="text-sm font-semibold tracking-tight">
                Arul Selvan
              </p>
              <p className="text-[10px] text-slate-400">
                Full Stack Developer · AI Enthusiast
              </p>
            </div>
          </div>

          <div className="hidden items-center gap-8 md:flex">
            <ul className="flex items-center gap-6 text-xs font-medium text-slate-200">
              {NAV_ITEMS.map((item) => (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => handleNavClick(item.id)}
                    className="relative text-slate-300 transition-colors hover:text-accent-blue"
                  >
                    {item.label}
                    <span className="absolute inset-x-0 -bottom-1 h-px bg-gradient-to-r from-accent-blue/0 via-accent-blue/70 to-accent-purple/0 opacity-0 transition-opacity group-hover:opacity-100" />
                  </button>
                </li>
              ))}
            </ul>
            <ThemeToggle />
          </div>

          {/* Mobile */}
          <div className="flex items-center gap-3 md:hidden">
            <ThemeToggle />
            <button
              type="button"
              aria-label={open ? 'Close navigation' : 'Open navigation'}
              onClick={() => setOpen((prev) => !prev)}
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-slate-900/60 text-slate-100"
            >
              {open ? <FiX size={18} /> : <FiMenu size={18} />}
            </button>
          </div>
        </nav>
      </div>

      {open && (
        <motion.div
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          className="mx-auto mt-2 max-w-6xl px-4 md:hidden"
        >
          <div className="glass-panel rounded-2xl px-4 py-3">
            <ul className="flex flex-col gap-2 text-sm text-slate-200">
              {NAV_ITEMS.map((item) => (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => handleNavClick(item.id)}
                    className="w-full rounded-xl px-3 py-2 text-left hover:bg-white/5"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </motion.div>
      )}
    </header>
  )
}


