# 🚀 Portholio - Программистское Портфолио

Современный и оригинальный сайт-портфолио в стилистике программистов с интерактивными элементами и красивыми анимациями.

## ✨ Особенности

- 🎨 **Оригинальный дизайн** в стилистике программистов
- ⚡ **Интерактивный терминал** с командами
- 🌊 **Matrix дождь** на фоне
- 📱 **Полностью адаптивный** дизайн
- 🎭 **Плавные анимации** с Framer Motion
- 🎯 **Динамическое портфолио** - легко загружать новые проекты
- 💻 **Современный стек** - React, TypeScript, Tailwind CSS

## 🛠️ Технологии

- **React 18** - Основной фреймворк
- **TypeScript** - Типизация
- **Tailwind CSS** - Стилизация
- **Framer Motion** - Анимации
- **Lucide React** - Иконки
- **Vite** - Сборщик

## 🚀 Быстрый старт

### Установка зависимостей

```bash
npm install
```

### Запуск в режиме разработки

```bash
npm run dev
```

Откройте [http://localhost:3000](http://localhost:3000) в браузере.

### Сборка для продакшена

```bash
npm run build
```

### Предварительный просмотр сборки

```bash
npm run preview
```

## 📁 Структура проекта

```
src/
├── components/          # React компоненты
│   ├── Header.tsx      # Навигация
│   ├── Hero.tsx        # Главная секция
│   ├── About.tsx       # Обо мне
│   ├── Skills.tsx      # Навыки
│   ├── Projects.tsx    # Проекты
│   ├── Contact.tsx     # Контакты
│   ├── Terminal.tsx    # Интерактивный терминал
│   └── MatrixRain.tsx  # Matrix эффект
├── App.tsx             # Главный компонент
├── main.tsx           # Точка входа
└── index.css          # Глобальные стили
```

## 🎨 Кастомизация

### Цветовая схема

Основные цвета определены в `tailwind.config.js`:

```javascript
colors: {
  'terminal-green': '#00ff00',
  'terminal-dark': '#0a0a0a',
  'code-blue': '#007acc',
  'code-purple': '#9c27b0',
  'code-orange': '#ff9800',
  'matrix-green': '#00ff41',
  'neon-blue': '#00d4ff',
  'neon-pink': '#ff0080',
  'dark-bg': '#0d1117',
  'darker-bg': '#010409',
  'card-bg': '#161b22',
  'border-color': '#30363d'
}
```

### Добавление проектов

Отредактируйте массив `projects` в `src/components/Projects.tsx`:

```typescript
const projects = [
  {
    id: 1,
    title: 'Название проекта',
    description: 'Описание проекта',
    image: '/path/to/image',
    technologies: ['React', 'Node.js'],
    category: 'frontend', // 'frontend', 'backend', 'fullstack'
    github: 'https://github.com/...',
    live: 'https://demo.com',
    featured: true // Показать как избранный
  }
]
```

### Изменение навыков

Отредактируйте объект `skillCategories` в `src/components/Skills.tsx`:

```typescript
const skillCategories = {
  frontend: {
    title: 'Frontend',
    icon: '🎨',
    skills: [
      { name: 'React', level: 95, color: '#61dafb' },
      // Добавьте свои навыки
    ]
  }
}
```

### Терминальные команды

Добавьте новые команды в объект `commands` в `src/components/Terminal.tsx`:

```typescript
const commands = {
  help: 'Доступные команды: help, about, skills, projects, contact, clear, exit',
  mycommand: 'Описание вашей команды',
  // Добавьте свои команды
}
```

## 🎯 Функциональность

### Интерактивный терминал

- Нажмите кнопку "> open_terminal" в правом верхнем углу
- Доступные команды: `help`, `about`, `skills`, `projects`, `contact`, `clear`, `exit`
- Анимированный ввод команд

### Анимации

- Плавные переходы между секциями
- Эффект печатающегося текста в Hero секции
- Hover эффекты на карточках
- Matrix дождь на фоне

### Адаптивность

- Полностью адаптивный дизайн
- Мобильное меню
- Оптимизированные изображения

## 📱 Поддерживаемые браузеры

- Chrome (рекомендуется)
- Firefox
- Safari
- Edge

## 🤝 Вклад в проект

1. Форкните репозиторий
2. Создайте ветку для новой функции (`git checkout -b feature/amazing-feature`)
3. Зафиксируйте изменения (`git commit -m 'Add amazing feature'`)
4. Отправьте в ветку (`git push origin feature/amazing-feature`)
5. Откройте Pull Request

## 📄 Лицензия

Этот проект распространяется под лицензией MIT. См. файл `LICENSE` для получения дополнительной информации.

## 🙏 Благодарности

- [Framer Motion](https://www.framer.com/motion/) - за потрясающие анимации
- [Tailwind CSS](https://tailwindcss.com/) - за утилитарные стили
- [Lucide](https://lucide.dev/) - за красивые иконки
- [Vite](https://vitejs.dev/) - за быстрый сборщик

---

**Создано с ❤️ для программистов**
