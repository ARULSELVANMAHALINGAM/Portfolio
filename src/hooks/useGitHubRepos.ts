import { useEffect, useState } from 'react'
import axios from 'axios'

export interface GitHubRepo {
  id: number
  name: string
  html_url: string
  description: string | null
  stargazers_count: number
}

interface Options {
  username: string
  limit?: number
}

export function useGitHubRepos({ username, limit = 6 }: Options) {
  const [repos, setRepos] = useState<GitHubRepo[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    let cancelled = false

    async function fetchRepos() {
      setLoading(true)
      setError(null)
      try {
        const response = await axios.get<GitHubRepo[]>(
          `https://api.github.com/users/${username}/repos`,
          {
            params: {
              sort: 'updated',
              per_page: limit,
            },
          },
        )
        if (!cancelled) {
          setRepos(response.data)
        }
      } catch (err) {
        if (!cancelled) {
          setError('Unable to load repositories from GitHub right now.')
        }
      } finally {
        if (!cancelled) {
          setLoading(false)
        }
      }
    }

    if (username) {
      fetchRepos()
    }

    return () => {
      cancelled = true
    }
  }, [username, limit])

  return { repos, loading, error }
}


