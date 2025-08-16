export interface GitHubRepo {
  id: number
  name: string
  description: string | null
  language: string | null
  updated_at: string
  created_at: string
  stargazers_count: number
  forks_count: number
  topics: string[]
  html_url: string
  homepage: string | null
  private: boolean
  fork: boolean
  size: number
  default_branch: string
  open_issues_count: number
  license: {
    name: string
  } | null
}

export interface GitHubUser {
  login: string
  id: number
  avatar_url: string
  name: string | null
  bio: string | null
  public_repos: number
  followers: number
  following: number
  created_at: string
  location: string | null
  company: string | null
  blog: string | null
  twitter_username: string | null
}

class GitHubAPI {
  private baseUrl = 'https://api.github.com'
  private cache = new Map<string, { data: any; timestamp: number }>()
  private cacheTimeout = 3600000 // 1 час

  private async fetchWithCache<T>(url: string): Promise<T> {
    const cacheKey = url
    const cached = this.cache.get(cacheKey)
    
    if (cached && (Date.now() - cached.timestamp) < this.cacheTimeout) {
      return cached.data
    }

    const response = await fetch(`${this.baseUrl}${url}`)
    
    if (!response.ok) {
      throw new Error(`GitHub API error: ${response.status} ${response.statusText}`)
    }
    
    const data = await response.json()
    
    this.cache.set(cacheKey, {
      data,
      timestamp: Date.now()
    })
    
    return data
  }

  async getUser(username: string): Promise<GitHubUser> {
    return this.fetchWithCache<GitHubUser>(`/users/${username}`)
  }

  async getUserRepos(username: string, options: {
    sort?: 'created' | 'updated' | 'pushed' | 'full_name'
    direction?: 'asc' | 'desc'
    per_page?: number
    page?: number
    type?: 'all' | 'owner' | 'public' | 'private' | 'member'
  } = {}): Promise<GitHubRepo[]> {
    const params = new URLSearchParams({
      sort: options.sort || 'updated',
      direction: options.direction || 'desc',
      per_page: (options.per_page || 20).toString(),
      page: (options.page || 1).toString(),
      type: options.type || 'public'
    })

    const repos = await this.fetchWithCache<GitHubRepo[]>(`/users/${username}/repos?${params}`)
    
    // Фильтруем только не-форки и публичные репозитории
    return repos.filter(repo => !repo.fork && !repo.private)
  }

  async getRepoDetails(username: string, repoName: string): Promise<GitHubRepo> {
    return this.fetchWithCache<GitHubRepo>(`/repos/${username}/${repoName}`)
  }

  async getRepoLanguages(username: string, repoName: string): Promise<Record<string, number>> {
    return this.fetchWithCache<Record<string, number>>(`/repos/${username}/${repoName}/languages`)
  }

  async getRepoTopics(username: string, repoName: string): Promise<{ names: string[] }> {
    return this.fetchWithCache<{ names: string[] }>(`/repos/${username}/${repoName}/topics`)
  }

  clearCache(): void {
    this.cache.clear()
  }

  clearCacheForUser(username: string): void {
    const keysToDelete = Array.from(this.cache.keys()).filter(key => 
      key.includes(`/users/${username}`) || key.includes(`/repos/${username}`)
    )
    keysToDelete.forEach(key => this.cache.delete(key))
  }
}

export const githubApi = new GitHubAPI()

// Утилиты для форматирования
export const formatDate = (dateString: string): string => {
  const date = new Date(dateString)
  const now = new Date()
  const diffTime = Math.abs(now.getTime() - date.getTime())
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24))
  
  if (diffDays === 1) return 'Updated today'
  if (diffDays < 7) return `Updated ${diffDays} days ago`
  if (diffDays < 30) return `Updated ${Math.floor(diffDays / 7)} weeks ago`
  if (diffDays < 365) return `Updated ${Math.floor(diffDays / 30)} months ago`
  
  return date.toLocaleDateString('en-US', { 
    year: 'numeric', 
    month: 'short', 
    day: 'numeric' 
  })
}

export const formatSize = (size: number): string => {
  if (size < 1024) return `${size} KB`
  if (size < 1024 * 1024) return `${(size / 1024).toFixed(1)} MB`
  return `${(size / (1024 * 1024)).toFixed(1)} GB`
}

export const getCategoryFromLanguage = (language: string | null): string => {
  if (!language) return 'other'
  
  const frontendLanguages = ['HTML', 'CSS', 'JavaScript', 'TypeScript', 'React', 'Vue', 'Angular', 'Svelte']
  const backendLanguages = ['Python', 'Java', 'C#', 'Go', 'Rust', 'PHP', 'Ruby', 'Node.js', 'C++', 'C']
  const devopsTools = ['Dockerfile', 'Shell', 'YAML', 'Makefile', 'Kubernetes', 'Terraform', 'Ansible']
  
  if (frontendLanguages.includes(language)) return 'frontend'
  if (backendLanguages.includes(language)) return 'backend'
  if (devopsTools.includes(language)) return 'devops'
  
  return 'other'
}
