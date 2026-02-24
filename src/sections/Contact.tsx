import { Section } from '../components/layout/Section'
import { ContactForm } from '../components/ContactForm'
import { CONTACT } from '../utils/constants'
import { FiGithub, FiLinkedin, FiMail } from 'react-icons/fi'

export function Contact() {
  return (
    <Section
      id="contact"
      eyebrow="Contact"
      title="Let’s build something impactful"
      description="Whether it’s an internship, project collaboration, or a research idea, I’d love to hear from you."
    >
      <div className="space-y-8">
        <ContactForm />

        <div className="flex flex-wrap items-center justify-between gap-4 text-xs text-slate-300">
          <div className="space-y-1">
            <p className="font-semibold text-slate-100">
              Connect on social platforms
            </p>
            <p className="text-slate-400">
              I share projects, experiments, and learnings regularly.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <a
              href={CONTACT.linkedin}
              target="_blank"
              rel="noreferrer"
              className="badge hover:bg-accent-blue/20"
            >
              <FiLinkedin size={14} className="mr-1" />
              LinkedIn
            </a>
            <a
              href={CONTACT.github}
              target="_blank"
              rel="noreferrer"
              className="badge hover:bg-accent-purple/20"
            >
              <FiGithub size={14} className="mr-1" />
              GitHub
            </a>
            <a
              href={`mailto:${CONTACT.email}`}
              className="badge hover:bg-accent-blue/20"
            >
              <FiMail size={14} className="mr-1" />
              Email
            </a>
          </div>
        </div>
      </div>
    </Section>
  )
}


