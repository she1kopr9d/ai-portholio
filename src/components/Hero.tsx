import { motion } from 'framer-motion'
import { ChevronDown, Github, Download, Code, Database, Server } from 'lucide-react'
import { useState, useEffect } from 'react'
import { useLanguage } from '../contexts/LanguageContext'
import { githubApi, type GitHubUser } from '../utils/githubApi'

const Hero = () => {
  const [githubStats, setGithubStats] = useState<GitHubUser | null>(null)
  const [currentTextIndex, setCurrentTextIndex] = useState(0)
  const { t, language: _ } = useLanguage()

  const typingTexts = [
    'Middle Fullstack Developer',
    'Python/Django Backend',
    'Docker & DevOps',
    'Clean Architecture'
  ]

  useEffect(() => {
    const fetchGitHubStats = async () => {
      try {
        const data = await githubApi.getUser('she1kopr9d')
        setGithubStats(data)
      } catch (error) {
        console.error('Error fetching GitHub stats:', error)
        // Fallback data
        setGithubStats({
          login: 'she1kopr9d',
          id: 1,
          avatar_url: '',
          name: 'Konoplev Arseny',
          bio: null,
          public_repos: 16,
          followers: 0,
          following: 0,
          created_at: '2020-10-26T05:38:55Z',
          location: 'Moscow, Russia',
          company: null,
          blog: null,
          twitter_username: null
        })
      }
    }

    fetchGitHubStats()
  }, [])

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTextIndex((prev) => (prev + 1) % typingTexts.length)
    }, 3000)

    return () => clearInterval(interval)
  }, [typingTexts.length])

  const stats = [
    {
      icon: <Code size={20} />,
      value: '2+',
      label: t.hero.stats.experience
    },
    {
      icon: <Database size={20} />,
      value: githubStats?.public_repos || 16,
      label: t.hero.stats.projects
    },
    {
      icon: <Server size={20} />,
      value: '3+',
      label: t.hero.stats.technologies
    }
  ]

  return (
    <div className="min-h-screen flex items-center justify-center relative overflow-hidden">
      {/* Background Circles */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 border border-editor-function/20 rounded-full"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 border border-editor-function/20 rounded-full"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 border border-editor-function/10 rounded-full"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        {/* Greeting */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mb-6"
        >
          <span className="text-editor-comment text-lg">
            {t.hero.greeting}
          </span>
        </motion.div>

        {/* Main Title */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-5xl md:text-7xl font-bold mb-6"
        >
          <span className="text-editor-text">{t.hero.title}</span>
        </motion.h1>

        {/* Subtitle with Typing Effect */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mb-8"
        >
          <h2 className="text-2xl md:text-3xl text-editor-comment mb-4">
            {t.hero.subtitle}{' '}
            <span className="text-editor-function font-mono">
              {typingTexts[currentTextIndex]}
            </span>
            <span className="animate-blink">|</span>
          </h2>
          <p className="text-lg text-editor-text max-w-2xl mx-auto">
            {t.hero.description}
          </p>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12"
        >
          {stats.map((stat, index) => (
            <div key={index} className="text-center">
              <div className="flex items-center justify-center mb-3">
                <div className="text-editor-function">
                  {stat.icon}
                </div>
              </div>
              <div className="text-3xl font-bold text-editor-text mb-1">
                {stat.value}
              </div>
              <div className="text-editor-comment text-sm">
                {stat.label}
              </div>
            </div>
          ))}
        </motion.div>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16"
        >
          <motion.a
            href="https://github.com/she1kopr9d"
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="bg-editor-active text-editor-text font-bold py-4 px-8 rounded-lg hover:bg-editor-sidebar transition-colors flex items-center space-x-2 border border-border-color"
          >
            <Github size={20} />
            <span>{t.hero.githubProfile}</span>
          </motion.a>

          <motion.a
            href="#contact"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="border border-border-color text-editor-text font-bold py-4 px-8 rounded-lg hover:bg-editor-bg transition-colors flex items-center space-x-2"
          >
            <Download size={20} />
            <span>{t.hero.getInTouch}</span>
          </motion.a>
        </motion.div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 1 }}
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
        >
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="text-editor-comment"
          >
            <ChevronDown size={24} />
          </motion.div>
        </motion.div>
      </div>

      {/* Floating Icons */}
      <motion.div
        animate={{ y: [0, -20, 0] }}
        transition={{ duration: 4, repeat: Infinity }}
        className="absolute top-20 right-20 text-editor-function/30"
      >
        <Code size={48} />
      </motion.div>

      <motion.div
        animate={{ y: [0, 20, 0] }}
        transition={{ duration: 5, repeat: Infinity }}
        className="absolute bottom-20 left-20 text-editor-function/20"
      >
        <Database size={40} />
      </motion.div>
    </div>
  )
}

export default Hero
