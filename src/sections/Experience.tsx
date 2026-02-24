import { Section } from '../components/layout/Section'
import { EXPERIENCE } from '../utils/constants'
import { TimelineItem } from '../components/TimelineItem'

export function Experience() {
  const [internship] = EXPERIENCE

  return (
    <Section
      id="experience"
      eyebrow="Internship"
      title="Real-world Java full stack experience"
      description="Hands-on internship experience at Yaazh Tech Pvt Ltd building a Bank Management System from UI to backend and cloud."
    >
      <div className="relative">
        <TimelineItem
          company={internship.company}
          role={internship.role}
          project={internship.project}
          period={internship.period}
          responsibilities={internship.responsibilities}
          techStack={internship.techStack}
        />
      </div>
    </Section>
  )
}


