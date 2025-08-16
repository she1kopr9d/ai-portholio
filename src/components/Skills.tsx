import { motion } from 'framer-motion'
import { useState } from 'react'
import { useLanguage } from '../contexts/LanguageContext'

const Skills = () => {
  const [activeCategory, setActiveCategory] = useState('all')
  const { t } = useLanguage()

  const skillCategories = [
    { id: 'all', name: t.skills.filters?.all || 'All' },
    { id: 'frontend', name: t.skills.filters?.frontend || 'Frontend' },
    { id: 'backend', name: t.skills.filters?.backend || 'Backend' },
    { id: 'database', name: t.skills.filters?.database || 'Database' },
    { id: 'devops', name: t.skills.filters?.devops || 'DevOps' },
    { id: 'messaging', name: t.skills.filters?.messaging || 'Messaging' },
    { id: 'infrastructure', name: t.skills.filters?.infrastructure || 'Infrastructure' },
    { id: 'additional', name: t.skills.filters?.additional || 'Additional' },
    { id: 'education', name: t.skills.filters?.education || 'Education' }
  ]

  const skills = {
    frontend: [
      { name: 'HTML', level: 90 },
      { name: 'CSS', level: 85 },
      { name: 'JavaScript', level: 80 },
      { name: 'React', level: 75 }
    ],
    backend: [
      { name: 'Python', level: 85 },
      { name: 'Django', level: 80 },
      { name: 'FastAPI', level: 75 }
    ],
    database: [
      { name: 'SQL', level: 80 },
      { name: 'SQLAlchemy', level: 75 },
      { name: 'Alembic', level: 70 }
    ],
    devops: [
      { name: 'Docker', level: 80 },
      { name: 'Git', level: 85 },
      { name: 'Kubernetes', level: 70 }
    ],
    messaging: [
      { name: 'Redis', level: 75 },
      { name: 'Kafka', level: 70 },
      { name: 'RabbitMQ', level: 65 }
    ],
    infrastructure: [
      { name: 'Nginx', level: 75 },
      { name: 'Linux', level: 80 }
    ],
    additional: [
      { name: 'C++', level: 70 },
      { name: 'C#', level: 75 },
      { name: 'Java', level: 65 },
      { name: 'Unity', level: 70 }
    ],
    education: [
      { name: 'Computer Science', level: 85 },
      { name: 'Discrete Math', level: 80 },
      { name: 'Higher Math', level: 75 }
    ]
  }

  const getFilteredSkills = () => {
    if (activeCategory === 'all') {
      return Object.values(skills).flat()
    }
    return skills[activeCategory as keyof typeof skills] || []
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
          &gt; skills.js
        </span>
        <h2 className="text-4xl md:text-5xl font-bold mb-6">
          {t.skills.title}
        </h2>
        <p className="text-lg text-editor-text max-w-2xl mx-auto">
          {t.skills.subtitle}
        </p>
      </motion.div>

      {/* Category Filters */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.2 }}
        viewport={{ once: true }}
        className="flex flex-wrap justify-center gap-4 mb-12"
      >
        {skillCategories.map((category) => (
          <motion.button
            key={category.id}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setActiveCategory(category.id)}
            className={`px-6 py-3 rounded-lg font-medium transition-colors ${
              activeCategory === category.id
                ? 'bg-editor-active text-editor-text'
                : 'bg-editor-bg text-editor-text hover:bg-editor-sidebar border border-border-color'
            }`}
          >
            {category.name}
          </motion.button>
        ))}
      </motion.div>

      {/* Skills Grid */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.4 }}
        viewport={{ once: true }}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16"
      >
        {getFilteredSkills().map((skill, index) => (
          <motion.div
            key={skill.name}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: index * 0.1 }}
            viewport={{ once: true }}
            className="glass-effect p-6 rounded-lg hover:bg-editor-active transition-colors"
          >
            <div className="flex justify-between items-center mb-3">
              <h3 className="text-lg font-semibold text-editor-text">{skill.name}</h3>
              <span className="text-editor-comment text-sm">{skill.level}%</span>
            </div>
            <div className="w-full bg-editor-bg rounded-full h-2">
              <motion.div
                initial={{ width: 0 }}
                whileInView={{ width: `${skill.level}%` }}
                transition={{ duration: 1, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-editor-function h-2 rounded-full"
              />
            </div>
          </motion.div>
        ))}
      </motion.div>

      {/* Always Learning Section */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.6 }}
        viewport={{ once: true }}
        className="text-center"
      >
        <div className="glass-effect p-8 rounded-lg max-w-4xl mx-auto">
          <h3 className="text-2xl font-bold mb-4 text-editor-text">{t.skills.alwaysLearning}</h3>
          <p className="text-editor-comment mb-6">
            Technology evolves rapidly, and so do I. I'm constantly exploring new frameworks, languages, and methodologies to stay at the forefront of development.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <span className="px-4 py-2 bg-editor-bg text-editor-text rounded-lg text-sm border border-border-color">
              Currently Learning: Advanced DevOps
            </span>
            <span className="px-4 py-2 bg-editor-bg text-editor-text rounded-lg text-sm border border-border-color">
              Next Goal: Cloud Architecture
            </span>
            <span className="px-4 py-2 bg-editor-bg text-editor-text rounded-lg text-sm border border-border-color">
              Passion: System Design
            </span>
          </div>
        </div>
      </motion.div>
    </div>
  )
}

export default Skills
