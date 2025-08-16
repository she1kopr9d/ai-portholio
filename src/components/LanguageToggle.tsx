import { motion } from 'framer-motion'
import { Globe } from 'lucide-react'
import { useLanguage } from '../contexts/LanguageContext'

const LanguageToggle = () => {
  const { language, setLanguage } = useLanguage()

  const toggleLanguage = () => {
    setLanguage(language === 'ru' ? 'en' : 'ru')
  }

  return (
    <motion.button
      onClick={toggleLanguage}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      className="flex items-center space-x-2 px-3 py-2 bg-editor-bg border border-border-color rounded-lg text-editor-text hover:bg-editor-sidebar transition-colors"
    >
      <Globe size={16} className="text-editor-function" />
      <span className="text-sm font-medium">
        {language === 'ru' ? 'RU' : 'EN'}
      </span>
    </motion.button>
  )
}

export default LanguageToggle
