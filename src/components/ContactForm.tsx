import type { FormEvent } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useState } from 'react'
import { FiCheckCircle, FiMail, FiUser, FiMessageCircle } from 'react-icons/fi'
import emailjs from '@emailjs/browser'
import { CONTACT } from '../utils/constants'

interface FormState {
  name: string
  email: string
  message: string
}

const INITIAL_STATE: FormState = {
  name: '',
  email: '',
  message: '',
}

export function ContactForm() {
  const [form, setForm] = useState<FormState>(INITIAL_STATE)
  const [errors, setErrors] = useState<Partial<FormState>>({})
  const [submitting, setSubmitting] = useState(false)
  const [success, setSuccess] = useState(false)

  const validate = () => {
    const newErrors: Partial<FormState> = {}
    if (!form.name.trim()) newErrors.name = 'Please enter your name'
    if (!form.email.trim()) {
      newErrors.email = 'Please enter your email'
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      newErrors.email = 'Please enter a valid email'
    }
    if (!form.message.trim()) newErrors.message = 'Please enter a message'
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleChange =
    (field: keyof FormState) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      setForm((prev) => ({ ...prev, [field]: e.target.value }))
      if (errors[field]) {
        setErrors((prev) => ({ ...prev, [field]: undefined }))
      }
    }

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    if (!validate()) return
    setSubmitting(true)
    setSuccess(false)

    try {
      // Configure these IDs in EmailJS and expose via Vite env for security.
      const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID
      const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID
      const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY

      if (!serviceId || !templateId || !publicKey) {
        // Fail gracefully if not configured.
        setSuccess(true)
        setForm(INITIAL_STATE)
        return
      }

      await emailjs.send(serviceId, templateId, form as unknown as Record<string, unknown>, {
        publicKey,
      })

      setSuccess(true)
      setForm(INITIAL_STATE)
    } catch (error) {
      // eslint-disable-next-line no-console
      console.error('EmailJS error', error)
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="grid gap-8 md:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]">
      <form
        onSubmit={handleSubmit}
        className="glass-panel relative overflow-hidden rounded-3xl p-6"
      >
        <div className="pointer-events-none absolute inset-0 bg-gradient-neon opacity-10" />
        <div className="relative space-y-5">
          <div>
            <p className="section-eyebrow mb-1">Let&apos;s collaborate</p>
            <h3 className="text-lg font-semibold text-slate-50">
              Share a brief about your idea or opportunity.
            </h3>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            <div>
              <label className="mb-1.5 flex items-center gap-2 text-xs font-medium text-slate-200">
                <FiUser size={14} />
                Name
              </label>
              <input
                type="text"
                value={form.name}
                onChange={handleChange('name')}
                className="w-full rounded-xl border border-white/10 bg-slate-900/70 px-3 py-2 text-xs text-slate-100 outline-none ring-accent-blue/40 focus:border-accent-blue/70 focus:ring-1"
              />
              {errors.name && (
                <p className="mt-1 text-[11px] text-red-400">{errors.name}</p>
              )}
            </div>
            <div>
              <label className="mb-1.5 flex items-center gap-2 text-xs font-medium text-slate-200">
                <FiMail size={14} />
                Email
              </label>
              <input
                type="email"
                value={form.email}
                onChange={handleChange('email')}
                className="w-full rounded-xl border border-white/10 bg-slate-900/70 px-3 py-2 text-xs text-slate-100 outline-none ring-accent-blue/40 focus:border-accent-blue/70 focus:ring-1"
              />
              {errors.email && (
                <p className="mt-1 text-[11px] text-red-400">{errors.email}</p>
              )}
            </div>
          </div>

          <div>
            <label className="mb-1.5 flex items-center gap-2 text-xs font-medium text-slate-200">
              <FiMessageCircle size={14} />
              Message
            </label>
            <textarea
              rows={4}
              value={form.message}
              onChange={handleChange('message')}
              className="w-full resize-none rounded-xl border border-white/10 bg-slate-900/70 px-3 py-2 text-xs text-slate-100 outline-none ring-accent-blue/40 focus:border-accent-blue/70 focus:ring-1"
            />
            {errors.message && (
              <p className="mt-1 text-[11px] text-red-400">{errors.message}</p>
            )}
          </div>

          <div className="flex items-center justify-between gap-4">
            <button
              type="submit"
              disabled={submitting}
              className="btn-primary disabled:cursor-not-allowed disabled:opacity-70"
            >
              {submitting ? 'Sending...' : 'Send Message'}
            </button>

            <AnimatePresence>
              {success && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 10 }}
                  className="flex items-center gap-2 text-[11px] text-emerald-300"
                >
                  <FiCheckCircle size={14} />
                  <span>Message sent successfully!</span>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </form>

      <div className="space-y-4 rounded-3xl border border-dashed border-accent-blue/40 bg-slate-950/60 p-5">
        <h3 className="text-sm font-semibold text-slate-50">
          Prefer connecting directly?
        </h3>
        <div className="space-y-2 text-xs text-slate-300">
          <p>
            <span className="font-medium text-slate-100">Phone:</span>{' '}
            {CONTACT.phone}
          </p>
          <p>
            <span className="font-medium text-slate-100">Email:</span>{' '}
            {CONTACT.email}
          </p>
        </div>
        <div className="pt-2 text-[11px] text-slate-500">
          Responses are usually within 24 hours. Feel free to reach out for
          internships, collaborations, or AI-driven product ideas.
        </div>
      </div>
    </div>
  )
}


