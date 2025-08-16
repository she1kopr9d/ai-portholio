import { motion } from 'framer-motion'
import { MapPin, Building, Calendar, Code, Database, Server } from 'lucide-react'
import { useLanguage } from '../contexts/LanguageContext'
import GitHubStats from './GitHubStats'

const About = () => {
  const { t } = useLanguage()

  const features = [
    {
      icon: <Code size={24} />,
      title: t.about.features.fullstack.title,
      description: t.about.features.fullstack.description
    },
    {
      icon: <Database size={24} />,
      title: t.about.features.backend.title,
      description: t.about.features.backend.description
    },
    {
      icon: <Server size={24} />,
      title: t.about.features.devops.title,
      description: t.about.features.devops.description
    }
  ]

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
          &gt; about.js
        </span>
        <h2 className="text-4xl md:text-5xl font-bold mb-6">
          {t.about.title.split(' ').slice(0, -1).join(' ')} <span className="text-editor-function">{t.about.title.split(' ').slice(-1)[0]}</span>
        </h2>
        <p className="text-lg text-editor-text max-w-3xl mx-auto">
          {t.about.subtitle}
        </p>
      </motion.div>

      <div className="grid lg:grid-cols-2 gap-12 items-start">
        {/* Left Column - Personal Info */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="space-y-8"
        >
          {/* Personal Info */}
          <div className="glass-effect p-8 rounded-lg">
            <h3 className="text-2xl font-bold mb-6 text-editor-text">{t.about.personalInfo.title}</h3>
            
            <div className="space-y-4">
              <div className="flex items-center space-x-4">
                <MapPin className="text-editor-function" size={20} />
                <div>
                  <span className="text-editor-comment text-sm">Location</span>
                  <p className="text-editor-text">{t.about.personalInfo.location}</p>
                </div>
              </div>
              
              <div className="flex items-center space-x-4">
                <Building className="text-editor-function" size={20} />
                <div>
                  <span className="text-editor-comment text-sm">Experience</span>
                  <p className="text-editor-text">{t.about.personalInfo.experience}</p>
                </div>
              </div>
              
              <div className="flex items-center space-x-4">
                <Calendar className="text-editor-function" size={20} />
                <div>
                  <span className="text-editor-comment text-sm">Age</span>
                  <p className="text-editor-text">{t.about.personalInfo.age}</p>
                </div>
              </div>
            </div>
          </div>

          {/* GitHub Stats */}
          <GitHubStats 
            username="she1kopr9d"
            stats={{
              public_repos: 16,
              followers: 0,
              following: 0,
              years_active: 4
            }}
          />

          {/* Features */}
          <div className="space-y-6">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="glass-effect p-6 rounded-lg"
              >
                <div className="flex items-start space-x-4">
                  <div className="text-editor-function mt-1">
                    {feature.icon}
                  </div>
                  <div>
                    <h4 className="text-lg font-semibold text-editor-text mb-2">
                      {feature.title}
                    </h4>
                    <p className="text-editor-comment">
                      {feature.description}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Right Column - Code Display */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="space-y-8"
        >
          {/* Code Block */}
          <div className="code-block">
            <div className="flex items-center justify-between mb-4">
              <span className="text-editor-comment text-sm">developer.js</span>
              <div className="flex space-x-2">
                <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                <div className="w-3 h-3 bg-green-500 rounded-full"></div>
              </div>
            </div>
            <pre className="text-sm">
              <span className="text-editor-keyword">class</span> <span className="text-editor-function">Developer</span> {'{'}
{'\n'}
  <span className="text-editor-keyword">constructor</span>() {'{'}
{'\n'}
    <span className="text-editor-variable">this</span>.<span className="text-editor-variable">name</span> = <span className="text-editor-string">'Коноплев Арсений'</span>;
{'\n'}
    <span className="text-editor-variable">this</span>.<span className="text-editor-variable">nickname</span> = <span className="text-editor-string">'she1kopr9d'</span>;
{'\n'}
    <span className="text-editor-variable">this</span>.<span className="text-editor-variable">level</span> = <span className="text-editor-string">'Middle'</span>;
{'\n'}
    <span className="text-editor-variable">this</span>.<span className="text-editor-variable">location</span> = <span className="text-editor-string">'Москва, Россия'</span>;
{'\n'}
  {'}'}
{'\n'}
{'\n'}
  <span className="text-editor-function">getSkills</span>() {'{'}
{'\n'}
    <span className="text-editor-keyword">return</span> [
{'\n'}
      <span className="text-editor-string">'Python'</span>, <span className="text-editor-string">'Django'</span>, <span className="text-editor-string">'FastAPI'</span>,
{'\n'}
      <span className="text-editor-string">'PostgreSQL'</span>, <span className="text-editor-string">'Redis'</span>, <span className="text-editor-string">'Kafka'</span>,
{'\n'}
      <span className="text-editor-string">'Docker'</span>, <span className="text-editor-string">'Git'</span>, <span className="text-editor-string">'Linux'</span>
{'\n'}
    ];
{'\n'}
  {'}'}
{'\n'}
{'\n'}
  <span className="text-editor-function">getExperience</span>() {'{'}
{'\n'}
    <span className="text-editor-keyword">return</span> [
{'\n'}
      {'{'}
{'\n'}
        <span className="text-editor-variable">company</span>: <span className="text-editor-string">'Мебельная Планета'</span>,
{'\n'}
        <span className="text-editor-variable">position</span>: <span className="text-editor-string">'Fullstack Developer'</span>,
{'\n'}
        <span className="text-editor-variable">duration</span>: <span className="text-editor-string">'2 месяца'</span>,
{'\n'}
        <span className="text-editor-variable">achievement</span>: <span className="text-editor-string">'Разработал Telegram бота для оформления ценников'</span>
{'\n'}
      {'}'}
{'\n'}
    ];
{'\n'}
  {'}'}
{'\n'}
{'\n'}
  <span className="text-editor-function">isAvailable</span>() {'{'}
{'\n'}
    <span className="text-editor-keyword">return</span> <span className="text-editor-keyword">true</span>;
{'\n'}
  {'}'}
{'\n'}
{'}'}
{'\n'}
{'\n'}
<span className="text-editor-comment">// Создаем экземпляр разработчика</span>
{'\n'}
<span className="text-editor-keyword">const</span> <span className="text-editor-variable">me</span> = <span className="text-editor-keyword">new</span> <span className="text-editor-function">Developer</span>();
{'\n'}
<span className="text-editor-function">console</span>.<span className="text-editor-function">log</span>(<span className="text-editor-string">'Ready for new challenges!'</span>);
            </pre>
          </div>

          {/* About Text */}
          <div className="glass-effect p-8 rounded-lg">
            <h3 className="text-2xl font-bold mb-6 text-editor-text">{t.about.journey.title}</h3>
            
            <div className="space-y-4 text-editor-comment">
              <p>
                {t.about.journey.intro}
              </p>
              
              <p>
                <span className="text-editor-function">Unity/C#</span> - {t.about.journey.unity}
              </p>
              
              <p>
                <span className="text-editor-function">Fullstack</span> - {t.about.journey.fullstack}
              </p>
              
              <p>
                <span className="text-editor-function">Backend</span> - {t.about.journey.backend}
              </p>
              
              <p>
                <span className="text-editor-function">Образование</span> - {t.about.journey.education}
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  )
}

export default About
