import { motion } from 'framer-motion'
import { Mail, Phone, MapPin, Github, MessageCircle, Globe } from 'lucide-react'
import { useLanguage } from '../contexts/LanguageContext'

const Contact = () => {
  const { t } = useLanguage()

  const contactInfo = [
    {
      icon: <Mail size={24} />,
      title: 'Email',
      value: 'she1kopr9d@icloud.com',
      link: 'mailto:she1kopr9d@icloud.com'
    },
    {
      icon: <Phone size={24} />,
      title: 'Phone',
      value: '+7 (932) 051-25-54',
      link: 'tel:+79320512554'
    },
    {
      icon: <MapPin size={24} />,
      title: 'Location',
      value: 'г. Балашиха, МО',
      link: '#'
    }
  ]

  const socialLinks = [
    {
      icon: <Github size={24} />,
      name: 'GitHub',
      url: 'https://github.com/she1kopr9d',
      color: 'hover:text-editor-function',
      description: 'Мои проекты и код'
    },
    {
      icon: <MessageCircle size={24} />,
      name: 'Telegram',
      url: 'https://t.me/she1kopr9d',
      color: 'hover:text-editor-function',
      description: 'Быстрая связь'
    },
    {
      icon: <Globe size={24} />,
      name: 'Хабр Карьера',
      url: 'https://career.habr.com/she1kopr9d',
      color: 'hover:text-editor-function',
      description: 'Резюме и опыт'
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
          &gt; contact.js
        </span>
        <h2 className="text-4xl md:text-5xl font-bold mb-6">
          {t.contact.title.split(' ').slice(0, -1).join(' ')} <span className="text-editor-function">{t.contact.title.split(' ').slice(-1)[0]}</span>
        </h2>
        <p className="text-lg text-editor-text max-w-2xl mx-auto">
          {t.contact.subtitle}
        </p>
      </motion.div>

      <div className="grid lg:grid-cols-2 gap-12">
        {/* Contact Information */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <div className="glass-effect p-8 rounded-lg">
            <h3 className="text-2xl font-bold mb-6 text-editor-text">{t.contact.contactInfo.title}</h3>
            
            <div className="space-y-6">
              {contactInfo.map((info, index) => (
                <motion.a
                  key={index}
                  href={info.link}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="flex items-center space-x-4 p-4 rounded-lg hover:bg-editor-bg transition-colors group"
                >
                  <div className="text-editor-function group-hover:scale-110 transition-transform">
                    {info.icon}
                  </div>
                  <div>
                    <h4 className="font-semibold text-editor-text">{info.title}</h4>
                    <p className="text-editor-comment">{info.value}</p>
                  </div>
                </motion.a>
              ))}
            </div>
          </div>

          {/* Availability Status */}
          <div className="glass-effect p-8 rounded-lg mt-8">
            <h3 className="text-2xl font-bold mb-6 text-editor-text">{t.contact.currentStatus.title}</h3>
            
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-3 h-3 bg-editor-function rounded-full animate-pulse"></div>
              <span className="text-editor-function font-medium">{t.contact.currentStatus.available}</span>
            </div>
            
            <p className="text-editor-comment text-sm">
              {t.contact.currentStatus.description}
            </p>
          </div>
        </motion.div>

        {/* Social Links */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <div className="glass-effect p-8 rounded-lg">
            <h3 className="text-2xl font-bold mb-6 text-editor-text">{t.contact.socialNetworks.title}</h3>
            
            <div className="grid grid-cols-1 gap-4">
              {socialLinks.map((social, index) => (
                <motion.a
                  key={index}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  initial={{ opacity: 0, scale: 0 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  whileHover={{ scale: 1.05, y: -5 }}
                  className="p-6 bg-editor-bg rounded-lg text-editor-comment transition-colors hover:bg-editor-sidebar border border-border-color group"
                >
                  <div className="flex items-center space-x-3 mb-2">
                    <div className={`text-editor-function group-hover:scale-110 transition-transform ${social.color}`}>
                      {social.icon}
                    </div>
                    <span className="font-semibold text-editor-text">{social.name}</span>
                  </div>
                  <p className="text-sm text-editor-comment">{social.description}</p>
                </motion.a>
              ))}
            </div>
          </div>

          {/* Quick Contact */}
          <div className="glass-effect p-8 rounded-lg mt-8">
            <h3 className="text-2xl font-bold mb-6 text-editor-text">{t.contact.quickContact.title}</h3>
            
            <div className="space-y-4">
              <p className="text-editor-comment">
                {t.contact.quickContact.description}
              </p>
              
              <motion.a
                href="https://t.me/she1kopr9d"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="inline-flex items-center space-x-2 bg-editor-active text-editor-text font-bold py-3 px-6 rounded-lg hover:bg-editor-sidebar transition-colors border border-border-color"
              >
                <MessageCircle size={20} />
                <span>{t.contact.quickContact.button}</span>
              </motion.a>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Footer Note */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.4 }}
        viewport={{ once: true }}
        className="text-center mt-16"
      >
        <p className="text-editor-comment">
          {t.contact.footer}
        </p>
      </motion.div>
    </div>
  )
}

export default Contact
