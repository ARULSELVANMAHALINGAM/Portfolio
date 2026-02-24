import CountUp from 'react-countup'
import { Section } from '../components/layout/Section'
import { FUNDED_PROJECT } from '../utils/constants'

export function FundedProject() {
  return (
    <Section
      id="funded"
      eyebrow="Funded Project"
      title={FUNDED_PROJECT.title}
      description="Security-first IoT solution that combines hardware sensing with intelligent monitoring to protect warehouse environments."
    >
      <div className="glass-panel neon-border relative overflow-hidden rounded-3xl p-6 md:p-8">
        <div className="pointer-events-none absolute -left-24 top-0 h-56 w-56 rounded-full bg-accent-blue/40 blur-3xl" />
        <div className="pointer-events-none absolute -right-24 bottom-0 h-56 w-56 rounded-full bg-accent-purple/40 blur-3xl" />

        <div className="relative flex flex-col items-start gap-6 md:flex-row md:items-center md:justify-between">
          <div className="space-y-2 text-sm text-slate-200">
            <p className="text-xs uppercase tracking-[0.2em] text-accent-blue">
              Funded by {FUNDED_PROJECT.fundedBy}
            </p>
            <p className="text-xs text-slate-400">
              Industry-aligned solution focused on secure, real-time monitoring
              of warehouse infrastructure using IoT and analytics.
            </p>
          </div>

          <div className="relative rounded-3xl border border-accent-blue/60 bg-slate-950/80 px-8 py-6 text-center shadow-neon-blue">
            <p className="text-xs font-medium uppercase tracking-[0.18em] text-slate-400">
              Grant Amount
            </p>
            <p className="mt-2 text-3xl font-semibold text-accent-blue">
              ₹
              <CountUp
                end={FUNDED_PROJECT.amountLakhs}
                decimals={1}
                duration={2.4}
              />{' '}
              Lakhs
            </p>
          </div>
        </div>
      </div>
    </Section>
  )
}


