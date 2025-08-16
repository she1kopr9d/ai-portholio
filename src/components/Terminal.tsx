import { motion, AnimatePresence } from 'framer-motion'
import { useState, useRef, useEffect } from 'react'
import { X, Terminal as TerminalIcon } from 'lucide-react'

interface TerminalProps {
  onClose: () => void
}

const Terminal = ({ onClose }: TerminalProps) => {
  const [input, setInput] = useState('')
  const [history, setHistory] = useState<string[]>([])
  const [currentCommand, setCurrentCommand] = useState('')
  const [isTyping, setIsTyping] = useState(false)
  const inputRef = useRef<HTMLInputElement>(null)

  const commands = {
    help: 'Available commands: help, about, skills, projects, contact, clear, exit',
    about: 'Middle Fullstack разработчик с опытом создания масштабируемых веб-приложений. Специализируюсь на Python/Django backend и современных frontend технологиях.',
    skills: 'Redis, ООП, CSS, REST, RabbitMQ, Алгоритмы и структуры данных, SQL, Оптимизация кода, Python, Celery, PostgreSQL',
    projects: 'Все это можно найти на моем GitHub',
    contact: 'Email: she1kopr9d@icloud.com, Phone: +7 932 051-25-54, Location: г. Балашиха, МО',
    clear: () => {
      setHistory([])
      return ''
    },
    exit: () => {
      onClose()
      return ''
    }
  }

  const handleCommand = (cmd: string) => {
    const command = cmd.toLowerCase().trim()
    let output = ''

    if (command in commands) {
      const result = commands[command as keyof typeof commands]
      output = typeof result === 'function' ? result() : result
    } else if (command) {
      output = `Command not found: ${command}. Type 'help' for available commands.`
    }

    if (output !== undefined) {
      setHistory(prev => [...prev, `$ ${cmd}`, output])
    }
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (input.trim()) {
      handleCommand(input)
      setInput('')
    }
  }

  const typeCommand = async (command: string) => {
    setIsTyping(true)
    setCurrentCommand('')
    
    for (let i = 0; i < command.length; i++) {
      setCurrentCommand(command.slice(0, i + 1))
      await new Promise(resolve => setTimeout(resolve, 100))
    }
    
    setIsTyping(false)
    handleCommand(command)
  }

  useEffect(() => {
    if (inputRef.current) {
      inputRef.current.focus()
    }
  }, [])

  useEffect(() => {
    // Auto-run welcome command
    const timer = setTimeout(() => {
      typeCommand('help')
    }, 1000)

    return () => clearTimeout(timer)
  }, [])

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.8 }}
        className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80"
        onClick={(e) => e.target === e.currentTarget && onClose()}
      >
        <motion.div
          initial={{ y: 50 }}
          animate={{ y: 0 }}
          className="w-full max-w-4xl h-96 bg-terminal-dark border border-terminal-green rounded-lg overflow-hidden shadow-2xl"
        >
          {/* Terminal Header */}
          <div className="flex items-center justify-between px-4 py-2 bg-card-bg border-b border-terminal-green">
            <div className="flex items-center space-x-2">
              <TerminalIcon size={16} className="text-terminal-green" />
              <span className="text-terminal-green font-code text-sm">Terminal</span>
            </div>
            <button
              onClick={onClose}
              className="text-gray-400 hover:text-white transition-colors"
            >
              <X size={16} />
            </button>
          </div>

          {/* Terminal Content */}
          <div className="p-4 h-full overflow-y-auto font-code text-sm">
            {/* Welcome Message */}
            <div className="text-terminal-green mb-4">
              <div>Welcome to Portholio Terminal v1.0.0</div>
              <div>Type 'help' for available commands</div>
              <div className="text-gray-400">---</div>
            </div>

            {/* Command History */}
            {history.map((line, index) => (
              <div key={index} className="mb-1">
                <span className={line.startsWith('$') ? 'text-terminal-green' : 'text-gray-300'}>
                  {line}
                </span>
              </div>
            ))}

            {/* Current Command Being Typed */}
            {isTyping && (
              <div className="mb-1">
                <span className="text-terminal-green">$ {currentCommand}</span>
                <span className="typing-cursor text-terminal-green">|</span>
              </div>
            )}

            {/* Input Line */}
            <form onSubmit={handleSubmit} className="flex items-center">
              <span className="text-terminal-green mr-2">$</span>
              <input
                ref={inputRef}
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                className="flex-1 bg-transparent text-white outline-none font-code"
                placeholder="Enter command..."
                disabled={isTyping}
              />
              {!isTyping && (
                <span className="typing-cursor text-terminal-green">|</span>
              )}
            </form>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  )
}

export default Terminal
