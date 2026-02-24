import { Section } from '../components/layout/Section'
import { PROJECTS } from '../utils/constants'
import { ProjectCard } from '../components/ProjectCard'

export function Projects() {
  return (
    <Section
      id="projects"
      eyebrow="Projects"
      title="Selected projects and experiments"
      description="A mix of production-style systems and exploratory projects across fintech, healthcare, and system design."
    >
      <div className="grid gap-4 md:grid-cols-3">
        {PROJECTS.map((project, index) => (
          <ProjectCard
            key={project.title}
            title={project.title}
            github={project.github}
            description={project.description}
            tech={project.tech}
            index={index}
          />
        ))}
      </div>
    </Section>
  )
}


