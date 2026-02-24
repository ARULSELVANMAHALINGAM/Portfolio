import { Section } from '../components/layout/Section'
import { SKILL_CATEGORIES } from '../utils/constants'
import { SkillBar } from '../components/SkillBar'
import { useScrollReveal } from '../hooks/useScrollReveal'

export function Skills() {
  const revealRef = useScrollReveal<HTMLDivElement>({ y: 60 })

  return (
    <Section
      id="skills"
      eyebrow="Skills"
      title="Full stack and AI skills that scale with real products"
      description="From Java full stack development to applied machine learning and data analytics, each skill is grounded in hands-on projects and internship work."
    >
      <div
        ref={revealRef}
        className="grid gap-6 md:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)]"
      >
        <div className="glass-panel rounded-3xl p-6">
          <div className="grid gap-4 md:grid-cols-2">
            {SKILL_CATEGORIES.map((category, catIndex) => (
              <div key={category.label} className="space-y-3">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent-blue">
                  {category.label}
                </p>
                <div className="space-y-2">
                  {category.items.map((skill, index) => (
                    <SkillBar
                      key={skill}
                      label={skill}
                      index={catIndex * 4 + index}
                    />
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-4">
          <div className="glass-panel rounded-3xl p-5 text-xs text-slate-300">
            <p className="font-semibold text-slate-100">
              How these skills come together
            </p>
            <p className="mt-2">
              • Java + Spring Boot power robust backend services and REST APIs.
            </p>
            <p>• React and modern JavaScript build fluid, responsive UIs.</p>
            <p>
              • MySQL and data analytics ensure that systems are data-driven and
              reliable.
            </p>
            <p>
              • Machine learning skills enable AI-enhanced solutions like fraud
              detection and medical predictions.
            </p>
          </div>
        </div>
      </div>
    </Section>
  )
}


