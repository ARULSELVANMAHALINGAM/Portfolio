import { Section } from '../components/layout/Section'
import { useGitHubRepos } from '../hooks/useGitHubRepos'
import { GITHUB_USERNAME } from '../utils/constants'
import { FiExternalLink, FiGithub, FiStar } from 'react-icons/fi'

export function GithubSection() {
  const { repos, loading, error } = useGitHubRepos({
    username: GITHUB_USERNAME,
    limit: 6,
  })

  return (
    <Section
      id="github"
      eyebrow="GitHub"
      title="Live repositories"
      description="A quick view into the latest repositories and experiments pushed to GitHub."
    >
      <div className="mb-4 flex items-center justify-between text-xs text-slate-400">
        <div className="inline-flex items-center gap-1">
          <FiGithub size={14} />
          <span>Username:</span>
          <span className="font-mono text-accent-blue">{GITHUB_USERNAME}</span>
        </div>
        <a
          href={`https://github.com/${GITHUB_USERNAME}`}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-1 text-accent-blue hover:text-accent-purple"
        >
          View profile
          <FiExternalLink size={12} />
        </a>
      </div>

      {loading && (
        <p className="text-sm text-slate-300">
          Fetching latest repositories from GitHub...
        </p>
      )}
      {error && (
        <p className="text-sm text-red-400">
          {error} Make sure the GitHub username is configured correctly.
        </p>
      )}

      {!loading && !error && (
        <div className="grid gap-4 md:grid-cols-3">
          {repos.map((repo) => (
            <a
              key={repo.id}
              href={repo.html_url}
              target="_blank"
              rel="noreferrer"
              className="glass-panel group relative flex flex-col rounded-2xl border border-white/10 bg-slate-950/80 p-4 text-xs text-slate-200 transition-transform hover:-translate-y-1"
            >
              <div className="pointer-events-none absolute inset-0 bg-gradient-neon opacity-0 transition-opacity duration-300 group-hover:opacity-40" />
              <div className="relative space-y-2">
                <p className="font-semibold text-slate-50">{repo.name}</p>
                {repo.description && (
                  <p className="line-clamp-3 text-[11px] text-slate-300">
                    {repo.description}
                  </p>
                )}
                <div className="mt-2 flex items-center justify-between text-[11px] text-slate-400">
                  <span className="inline-flex items-center gap-1">
                    <FiStar size={12} className="text-yellow-300" />
                    <span>{repo.stargazers_count}</span>
                  </span>
                  <span className="inline-flex items-center gap-1 text-accent-blue">
                    Open
                    <FiExternalLink size={11} />
                  </span>
                </div>
              </div>
            </a>
          ))}
        </div>
      )}
    </Section>
  )
}


