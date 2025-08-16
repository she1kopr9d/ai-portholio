import { motion } from 'framer-motion'
import { useState, useEffect } from 'react'
import { Github, ExternalLink, Star, GitBranch, Calendar, Eye } from 'lucide-react'
import { useLanguage } from '../contexts/LanguageContext'
import { githubApi, formatDate, formatSize, getCategoryFromLanguage, type GitHubRepo } from '../utils/githubApi'

const Projects = () => {
  const [repos, setRepos] = useState<GitHubRepo[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [activeFilter, setActiveFilter] = useState('all')
  const { t } = useLanguage()

  const filters = [
    { id: 'all', name: t.projects.filters.all },
    { id: 'frontend', name: t.projects.filters.frontend },
    { id: 'backend', name: t.projects.filters.backend },
    { id: 'devops', name: t.projects.filters.devops },
    { id: 'other', name: t.projects.filters.other }
  ]

  useEffect(() => {
    const fetchRepos = async () => {
      setLoading(true)
      setError(null)
      
      try {
        const data = await githubApi.getUserRepos('she1kopr9d', {
          sort: 'updated',
          direction: 'desc',
          per_page: 20,
          type: 'public'
        })
        
        // Сортируем по дате обновления
        data.sort((a, b) => new Date(b.updated_at).getTime() - new Date(a.updated_at).getTime())
        
        setRepos(data)
        
      } catch (error) {
        console.error('Error fetching repos:', error)
        setError('Failed to load projects from GitHub. Please try again later.')
        
        // Показываем fallback данные
        setRepos([
          {
            id: 1,
            name: 'portfolio-website',
            description: 'Personal portfolio website built with React and TypeScript',
            language: 'TypeScript',
            updated_at: '2024-01-15T10:30:00Z',
            created_at: '2024-01-01T00:00:00Z',
            stargazers_count: 5,
            forks_count: 2,
            topics: ['react', 'typescript', 'portfolio'],
            html_url: 'https://github.com/she1kopr9d/portfolio',
            homepage: null,
            private: false,
            fork: false,
            size: 1024,
            default_branch: 'main',
            open_issues_count: 0,
            license: null
          }
        ])
      } finally {
        setLoading(false)
      }
    }

    fetchRepos()
  }, [])

  const filteredRepos = repos.filter(repo => {
    if (activeFilter === 'all') return true
    return getCategoryFromLanguage(repo.language) === activeFilter
  })

  const refreshProjects = () => {
    githubApi.clearCacheForUser('she1kopr9d')
    setError(null)
    setLoading(true)
    
    // Перезагружаем данные
    fetch(`https://api.github.com/users/she1kopr9d/repos?sort=updated&per_page=20&type=public`)
      .then(response => response.json())
      .then(data => {
        const filteredData = data.filter((repo: GitHubRepo) => !repo.fork && !repo.private)
        filteredData.sort((a: GitHubRepo, b: GitHubRepo) => 
          new Date(b.updated_at).getTime() - new Date(a.updated_at).getTime()
        )
        setRepos(filteredData)
        setLoading(false)
      })
      .catch(error => {
        console.error('Error refreshing repos:', error)
        setError('Failed to refresh projects. Please try again later.')
        setLoading(false)
      })
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="text-center mb-16"
      >
        <span className="text-editor-function font-code text-sm">
          &gt; projects.js
        </span>
        <h2 className="text-4xl md:text-5xl font-bold mb-6">
          {t.projects.title}
        </h2>
        <p className="text-lg text-editor-text max-w-2xl mx-auto">
          {t.projects.subtitle}
        </p>
      </motion.div>

      {/* Error Message */}
      {error && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-red-500/10 border border-red-500/20 rounded-lg p-4 mb-8 text-center"
        >
          <p className="text-red-400 mb-2">{error}</p>
          <button
            onClick={refreshProjects}
            className="text-sm text-red-300 hover:text-red-200 underline"
          >
            Try again
          </button>
        </motion.div>
      )}

      {/* Filters */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.2 }}
        viewport={{ once: true }}
        className="flex flex-wrap justify-center gap-4 mb-12"
      >
        {filters.map((filter) => (
          <motion.button
            key={filter.id}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setActiveFilter(filter.id)}
            className={`px-6 py-3 rounded-lg font-medium transition-colors ${
              activeFilter === filter.id
                ? 'bg-editor-active text-editor-text'
                : 'bg-editor-bg text-editor-text hover:bg-editor-sidebar border border-border-color'
            }`}
          >
            {filter.name} ({filteredRepos.length})
          </motion.button>
        ))}
      </motion.div>

      {/* Projects Grid */}
      {loading ? (
        <div className="text-center py-20">
          <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-editor-function"></div>
          <p className="text-editor-comment mt-4">Loading projects from GitHub...</p>
        </div>
      ) : filteredRepos.length === 0 ? (
        <div className="text-center py-20">
          <p className="text-editor-comment">No projects found for this category.</p>
        </div>
      ) : (
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16"
        >
          {filteredRepos.map((repo, index) => (
            <motion.div
              key={repo.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="glass-effect p-6 rounded-lg hover:bg-editor-active transition-colors group"
            >
              <div className="flex justify-between items-start mb-4">
                <h3 className="text-lg font-semibold text-editor-text group-hover:text-editor-function transition-colors">
                  {repo.name}
                </h3>
                <a
                  href={repo.html_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-editor-function hover:text-editor-text transition-colors"
                >
                  <Github size={20} />
                </a>
              </div>

              <p className="text-editor-comment text-sm mb-4 line-clamp-3">
                {repo.description || 'No description available'}
              </p>

              {/* Stats */}
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center space-x-4 text-sm text-editor-comment">
                  <div className="flex items-center space-x-1">
                    <Star size={14} />
                    <span>{repo.stargazers_count}</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <GitBranch size={14} />
                    <span>{repo.forks_count}</span>
                  </div>
                  {repo.open_issues_count > 0 && (
                    <div className="flex items-center space-x-1">
                      <Eye size={14} />
                      <span>{repo.open_issues_count}</span>
                    </div>
                  )}
                </div>
                <span className="text-xs text-editor-function bg-editor-bg px-2 py-1 rounded">
                  {repo.language || 'Other'}
                </span>
              </div>

              {/* Topics */}
              {repo.topics && repo.topics.length > 0 && (
                <div className="flex flex-wrap gap-2 mb-4">
                  {repo.topics.slice(0, 3).map((topic) => (
                    <span
                      key={topic}
                      className="px-2 py-1 bg-editor-bg border border-border-color rounded text-xs text-editor-comment"
                    >
                      {topic}
                    </span>
                  ))}
                  {repo.topics.length > 3 && (
                    <span className="px-2 py-1 bg-editor-bg border border-border-color rounded text-xs text-editor-comment">
                      +{repo.topics.length - 3}
                    </span>
                  )}
                </div>
              )}

              {/* Footer */}
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4 text-xs text-editor-comment">
                  <div className="flex items-center space-x-1">
                    <Calendar size={12} />
                    <span>{formatDate(repo.updated_at)}</span>
                  </div>
                  <span>{formatSize(repo.size)}</span>
                </div>
                <div className="flex items-center space-x-2">
                  {repo.homepage && (
                    <a
                      href={repo.homepage}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-editor-function hover:text-editor-text transition-colors"
                      title="Live Demo"
                    >
                      <ExternalLink size={16} />
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      )}

      {/* CTA */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.6 }}
        viewport={{ once: true }}
        className="text-center"
      >
        <p className="text-editor-comment mb-6">
          I'm always working on new projects and contributing to open source. Check out my GitHub profile for the latest updates!
        </p>
        <motion.a
          href="https://github.com/she1kopr9d"
          target="_blank"
          rel="noopener noreferrer"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="inline-flex items-center space-x-2 bg-editor-active text-editor-text font-bold py-3 px-6 rounded-lg hover:bg-editor-sidebar transition-colors border border-border-color"
        >
          <Github size={20} />
          <span>{t.projects.viewMore}</span>
        </motion.a>
      </motion.div>
    </div>
  )
}

export default Projects
