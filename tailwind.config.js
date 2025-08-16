/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'terminal-green': '#00ff00',
        'terminal-dark': '#0a0a0a',
        'code-blue': '#007acc',
        'code-purple': '#9c27b0',
        'code-orange': '#ff9800',
        'matrix-green': '#00ff41',
        'neon-blue': '#00d4ff',
        'neon-pink': '#ff0080',
        'dark-bg': '#1e1e1e',
        'darker-bg': '#252526',
        'card-bg': '#2d2d30',
        'border-color': '#3e3e42',
        'editor-bg': '#1e1e1e',
        'editor-sidebar': '#252526',
        'editor-active': '#37373d',
        'editor-text': '#cccccc',
        'editor-comment': '#6a9955',
        'editor-string': '#ce9178',
        'editor-keyword': '#569cd6',
        'editor-function': '#dcdcaa',
        'editor-variable': '#9cdcfe'
      },
      fontFamily: {
        'mono': ['JetBrains Mono', 'Fira Code', 'Consolas', 'monospace'],
        'code': ['Source Code Pro', 'Monaco', 'monospace']
      },
      animation: {
        'glow': 'glow 2s ease-in-out infinite alternate',
        'typing': 'typing 3.5s steps(40, end)',
        'blink': 'blink 1s infinite',
        'matrix': 'matrix 20s linear infinite',
        'float': 'float 6s ease-in-out infinite',
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      },
      keyframes: {
        glow: {
          '0%': { boxShadow: '0 0 5px #00ff00, 0 0 10px #00ff00, 0 0 15px #00ff00' },
          '100%': { boxShadow: '0 0 10px #00ff00, 0 0 20px #00ff00, 0 0 30px #00ff00' }
        },
        typing: {
          'from': { width: '0' },
          'to': { width: '100%' }
        },
        blink: {
          '0%, 50%': { opacity: '1' },
          '51%, 100%': { opacity: '0' }
        },
        matrix: {
          '0%': { transform: 'translateY(-100%)' },
          '100%': { transform: 'translateY(100vh)' }
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-20px)' }
        }
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'gradient-conic': 'conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))',
      }
    },
  },
  plugins: [],
}
