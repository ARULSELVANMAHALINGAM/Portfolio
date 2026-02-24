import { Section } from '../components/layout/Section'

export function About() {
  return (
    <Section
      id="about"
      eyebrow="About"
      title="Engineering intelligent, human-centered solutions"
      description="Motivated Computer Science Engineering student with strong foundation in programming, full stack development and AI-based systems. Passionate about solving real-world problems using scalable and intelligent solutions."
    >
      <div className="grid gap-6 md:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]">
        <div className="glass-panel relative overflow-hidden rounded-3xl p-6">
          <div className="pointer-events-none absolute inset-0 bg-gradient-neon opacity-20" />
          <div className="relative space-y-4 text-sm text-slate-200">
            <p>
              I enjoy taking complex domain problems—from banking workflows to
              healthcare decision support—and simplifying them into intuitive,
              responsive interfaces backed by solid engineering.
            </p>
            <p>
              My current focus areas include Java full stack development with
              Spring Boot and React, production-grade REST APIs, and AI models
              that turn raw data into actionable insights.
            </p>
            <p>
              Beyond academics, I explore side projects, hackathon ideas, and
              open-source tools that push me to design systems that are
              performant, secure, and maintainable.
            </p>
          </div>
        </div>

        <div className="space-y-4 text-sm text-slate-200">
          <div className="glass-panel rounded-3xl p-4">
            <p className="text-xs font-semibold text-slate-400">
              Snapshot metrics
            </p>
            <div className="mt-3 grid grid-cols-2 gap-3 text-xs">
              <div>
                <p className="text-slate-400">CGPA</p>
                <p className="text-lg font-semibold text-accent-blue">8.0</p>
              </div>
              <div>
                <p className="text-slate-400">Focus</p>
                <p className="text-[13px] font-semibold">
                  Full Stack · AI · ML
                </p>
              </div>
            </div>
          </div>

          <div className="glass-panel rounded-3xl p-4 text-xs text-slate-300">
            <p className="font-semibold text-slate-100">
              Design & engineering principles
            </p>
            <ul className="mt-2 space-y-1.5">
              <li>• Human-first, accessible experiences</li>
              <li>• Clean architecture and separation of concerns</li>
              <li>• Performance, observability, and maintainability</li>
              <li>• AI where it meaningfully amplifies outcomes</li>
            </ul>
          </div>
        </div>
      </div>
    </Section>
  )
}


