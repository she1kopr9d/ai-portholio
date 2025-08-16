import { motion } from 'framer-motion'
import { Github, Users, GitBranch, Calendar } from 'lucide-react'

interface GitHubStatsProps {
  username: string
  stats: {
    public_repos: number
    followers: number
    following: number
    created_at?: string
    years_active?: number
  }
}

const GitHubStats = ({ username, stats }: GitHubStatsProps) => {
  const yearsActive = stats.years_active || (stats.created_at ? new Date().getFullYear() - new Date(stats.created_at).getFullYear() : 0)

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      viewport={{ once: true }}
      className="glass-effect p-8 rounded-lg"
    >
      <div className="flex items-center space-x-3 mb-6">
        <Github size={24} className="text-editor-function" />
        <h3 className="text-2xl font-bold text-editor-text">GitHub Profile</h3>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
        <div className="text-center">
          <div className="flex items-center justify-center mb-2">
            <GitBranch size={20} className="text-editor-function" />
          </div>
          <div className="text-2xl font-bold text-editor-text">{stats.public_repos}</div>
          <div className="text-sm text-editor-comment">Repositories</div>
        </div>

        <div className="text-center">
          <div className="flex items-center justify-center mb-2">
            <Users size={20} className="text-editor-function" />
          </div>
          <div className="text-2xl font-bold text-editor-text">{stats.followers}</div>
          <div className="text-sm text-editor-comment">Followers</div>
        </div>

        <div className="text-center">
          <div className="flex items-center justify-center mb-2">
            <Users size={20} className="text-editor-function" />
          </div>
          <div className="text-2xl font-bold text-editor-text">{stats.following}</div>
          <div className="text-sm text-editor-comment">Following</div>
        </div>

        <div className="text-center">
          <div className="flex items-center justify-center mb-2">
            <Calendar size={20} className="text-editor-function" />
          </div>
          <div className="text-2xl font-bold text-editor-text">{yearsActive}+</div>
          <div className="text-sm text-editor-comment">Years Active</div>
        </div>
      </div>

      <div className="mt-6 pt-6 border-t border-border-color">
        <a
          href={`https://github.com/${username}`}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center space-x-2 text-editor-function hover:text-editor-text transition-colors"
        >
          <Github size={16} />
          <span>View Profile on GitHub</span>
        </a>
      </div>
    </motion.div>
  )
}

export default GitHubStats
