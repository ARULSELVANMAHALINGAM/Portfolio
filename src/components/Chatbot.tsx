import { AnimatePresence, motion } from 'framer-motion'
import type { FormEvent } from 'react'
import { useMemo, useState } from 'react'
import { FiMessageCircle, FiSend, FiX } from 'react-icons/fi'
import { CHAT_KNOWLEDGE } from '../utils/constants'

interface ChatMessage {
  from: 'user' | 'bot'
  text: string
}

const INITIAL_MESSAGES: ChatMessage[] = [
  {
    from: 'bot',
    text: 'Hi, I am Arul’s AI assistant. Ask me about his skills, projects, internship, funded project, or how to contact him.',
  },
]

export function Chatbot() {
  const [open, setOpen] = useState(false)
  const [messages, setMessages] = useState<ChatMessage[]>(INITIAL_MESSAGES)
  const [input, setInput] = useState('')

  const handleToggle = () => {
    setOpen((prev) => !prev)
  }

  const getBotReply = useMemo(
    () =>
      (question: string): string => {
        const q = question.toLowerCase()

        if (q.includes('skill') || q.includes('tech')) {
          const skills = CHAT_KNOWLEDGE.skills
            .map((cat) => `${cat.label}: ${cat.items.join(', ')}`)
            .join(' | ')
          return `Arul works across ${skills}.`
        }

        if (q.includes('intern') || q.includes('experience')) {
          const exp = CHAT_KNOWLEDGE.experience[0]
          return `Arul interned at ${exp.company} as ${exp.role} on the “${exp.project}” project, working with ${exp.techStack.join(', ')}.`
        }

        if (q.includes('project') && q.includes('fund')) {
          const f = CHAT_KNOWLEDGE.fundedProject
          return `Arul’s funded project is “${f.title}” under ${f.fundedBy} with a grant of ₹${f.amountLakhs} Lakhs.`
        }

        if (q.includes('project')) {
          return `Some of Arul’s highlighted projects include ${CHAT_KNOWLEDGE.projects
            .slice(0, 4)
            .map((p) => p.title)
            .join(', ')} and more.`
        }

        if (q.includes('contact') || q.includes('reach')) {
          return `You can reach Arul at ${CHAT_KNOWLEDGE.contact.email} or phone ${CHAT_KNOWLEDGE.contact.phone}.`
        }

        if (q.includes('cgpa') || q.includes('study') || q.includes('student')) {
          return `${CHAT_KNOWLEDGE.summary} His current CGPA is 8.0.`
        }

        return 'I may not fully understand that yet. Try asking about skills, projects, internship, funded project, or how to contact Arul.'
      },
    [],
  )

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const trimmed = input.trim()
    if (!trimmed) return
    const reply = getBotReply(trimmed)
    setMessages((prev) => [
      ...prev,
      { from: 'user', text: trimmed },
      { from: 'bot', text: reply },
    ])
    setInput('')
  }

  return (
    <>
      <button
        type="button"
        onClick={handleToggle}
        aria-label="Open Arul’s AI chatbot"
        className="fixed bottom-6 right-6 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-tr from-accent-blue to-accent-purple text-white shadow-neon-purple focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-blue"
      >
        <FiMessageCircle size={22} />
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 40, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 40, scale: 0.96 }}
            transition={{ duration: 0.25 }}
            className="fixed bottom-24 right-6 z-40 w-[min(22rem,100vw-2.5rem)]"
          >
            <div className="glass-panel flex h-96 flex-col rounded-3xl border border-white/15 bg-slate-950/80 p-4 shadow-neon-blue">
              <div className="mb-3 flex items-center justify-between gap-2">
                <div>
                  <p className="text-xs font-semibold text-slate-50">
                    Arul’s AI Assistant
                  </p>
                  <p className="text-[10px] text-slate-400">
                    Ask anything about his portfolio.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={handleToggle}
                  aria-label="Close chatbot"
                  className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-slate-900/80 text-slate-300"
                >
                  <FiX size={14} />
                </button>
              </div>

              <div className="flex-1 space-y-2 overflow-y-auto rounded-2xl bg-slate-900/70 p-3">
                {messages.map((msg, idx) => (
                  <div
                    key={idx}
                    className={`flex ${
                      msg.from === 'user' ? 'justify-end' : 'justify-start'
                    }`}
                  >
                    <div
                      className={`max-w-[80%] rounded-2xl px-3 py-2 text-[11px] leading-relaxed ${
                        msg.from === 'user'
                          ? 'bg-gradient-to-r from-accent-blue to-accent-purple text-white shadow-neon-blue'
                          : 'bg-slate-800/80 text-slate-100 border border-white/5'
                      }`}
                    >
                      {msg.text}
                    </div>
                  </div>
                ))}
              </div>

              <form
                onSubmit={handleSubmit}
                className="mt-3 flex items-center gap-2 rounded-2xl bg-slate-900/90 px-2 py-1.5"
              >
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Ask about skills, projects, internship..."
                  className="flex-1 bg-transparent text-xs text-slate-100 outline-none placeholder:text-slate-500"
                />
                <button
                  type="submit"
                  className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-accent-blue text-slate-950"
                  aria-label="Send message"
                >
                  <FiSend size={14} />
                </button>
              </form>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}


