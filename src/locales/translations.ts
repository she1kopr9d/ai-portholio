export interface Translations {
  nav: {
    home: string
    about: string
    skills: string
    projects: string
    contact: string
  }
  hero: {
    greeting: string
    title: string
    subtitle: string
    description: string
    githubProfile: string
    getInTouch: string
    stats: {
      experience: string
      projects: string
      technologies: string
    }
  }
  about: {
    title: string
    subtitle: string
    personalInfo: {
      title: string
      location: string
      experience: string
      age: string
    }
    features: {
      fullstack: {
        title: string
        description: string
      }
      backend: {
        title: string
        description: string
      }
      devops: {
        title: string
        description: string
      }
    }
    journey: {
      title: string
      intro: string
      unity: string
      fullstack: string
      backend: string
      education: string
    }
  }
  skills: {
    title: string
    subtitle: string
    alwaysLearning: string
    filters: {
      all: string
      frontend: string
      backend: string
      database: string
      devops: string
      messaging: string
      infrastructure: string
      additional: string
      education: string
    }
  }
  projects: {
    title: string
    subtitle: string
    viewMore: string
    filters: {
      all: string
      frontend: string
      backend: string
      devops: string
      other: string
    }
  }
  contact: {
    title: string
    subtitle: string
    contactInfo: {
      title: string
    }
    socialNetworks: {
      title: string
    }
    currentStatus: {
      title: string
      available: string
      description: string
    }
    quickContact: {
      title: string
      description: string
      button: string
    }
    footer: string
  }
}

export const translations: Record<string, Translations> = {
  ru: {
    nav: {
      home: 'Главная',
      about: 'Обо мне',
      skills: 'Навыки',
      projects: 'Проекты',
      contact: 'Контакты'
    },
    hero: {
      greeting: 'Привет, я',
      title: 'Коноплев Арсений',
      subtitle: 'I\'m a',
      description: 'Создаю масштабируемые веб-приложения с использованием Django, PostgreSQL и современных технологий. Специализируюсь на backend архитектуре и DevOps практиках.',
      githubProfile: 'GitHub Profile',
      getInTouch: 'Связаться',
      stats: {
        experience: 'Месяцев опыта',
        projects: 'Проектов',
        technologies: 'Технологий'
      }
    },
    about: {
      title: 'About Me',
      subtitle: 'Middle Fullstack разработчик с опытом создания масштабируемых веб-приложений. Специализируюсь на Python/Django backend и современных frontend технологиях.',
      personalInfo: {
        title: 'Personal Info',
        location: 'Москва, Россия',
        experience: '2+ месяца коммерческого опыта',
        age: '19 лет'
      },
      features: {
        fullstack: {
          title: 'Fullstack Development',
          description: 'Создаю полноценные веб-приложения с использованием Django, PostgreSQL и современных frontend технологий'
        },
        backend: {
          title: 'Backend Architecture',
          description: 'Проектирую чистую архитектуру с использованием Redis, Kafka, Celery для масштабируемых решений'
        },
        devops: {
          title: 'DevOps & Deployment',
          description: 'Настраиваю Docker контейнеры, CI/CD пайплайны и развертывание на Linux серверах'
        }
      },
      journey: {
        title: 'Мой путь в программировании',
        intro: 'Программирование интересно мне не только в целях получения заработка, но и для души. Ищу работу для поднятия квалификации и опыта, так как ранее писал в основном свои проекты.',
        unity: 'начал с разработки игр для себя, что дало хорошее понимание ООП принципов.',
        fullstack: 'перешел к изучению веб-разработки, освоил frontend технологии.',
        backend: 'сейчас активно развиваюсь в backend части. Основной стек: Django, PostgreSQL, Docker, Redis, Kafka, Celery.',
        education: 'обучался в СПбПУ на направлении "Математика и компьютерные науки", изучал высшую математику, дискретную математику, C++.'
      }
    },
    skills: {
      title: 'Skills',
      subtitle: 'Мои технические навыки и технологии, с которыми я работаю',
      alwaysLearning: 'Всегда изучаю новые технологии',
      filters: {
        all: 'Все',
        frontend: 'Frontend',
        backend: 'Backend',
        database: 'База данных',
        devops: 'DevOps',
        messaging: 'Сообщения',
        infrastructure: 'Инфраструктура',
        additional: 'Дополнительно',
        education: 'Образование'
      }
    },
    projects: {
      title: 'Projects',
      subtitle: 'Мои последние проекты с GitHub',
      viewMore: 'Посмотреть больше на GitHub',
      filters: {
        all: 'Все',
        frontend: 'Frontend',
        backend: 'Backend',
        devops: 'DevOps',
        other: 'Другое'
      }
    },
    contact: {
      title: 'Get In Touch',
      subtitle: 'Готов к новым проектам и интересным предложениям! Свяжитесь со мной любым удобным способом.',
      contactInfo: {
        title: 'Contact Information'
      },
      socialNetworks: {
        title: 'Social Networks'
      },
      currentStatus: {
        title: 'Current Status',
        available: 'Available for new projects',
        description: 'Ищу работу для поднятия квалификации и опыта. Готов к удаленной работе и интересным проектам. Специализируюсь на Python/Django backend разработке.'
      },
      quickContact: {
        title: 'Quick Contact',
        description: 'Самый быстрый способ связаться со мной - это Telegram. Обычно отвечаю в течение нескольких минут.',
        button: 'Написать в Telegram'
      },
      footer: 'Спасибо за посещение! Буду рад обсудить ваш проект. 🚀'
    }
  },
  en: {
    nav: {
      home: 'Home',
      about: 'About',
      skills: 'Skills',
      projects: 'Projects',
      contact: 'Contact'
    },
    hero: {
      greeting: 'Hello, I\'m',
      title: 'Konoplev Arseny',
      subtitle: 'I\'m a',
      description: 'Creating scalable web applications using Django, PostgreSQL and modern technologies. Specializing in backend architecture and DevOps practices.',
      githubProfile: 'GitHub Profile',
      getInTouch: 'Get In Touch',
      stats: {
        experience: 'Months Experience',
        projects: 'Projects',
        technologies: 'Technologies'
      }
    },
    about: {
      title: 'About Me',
      subtitle: 'Middle Fullstack developer with experience in creating scalable web applications. Specializing in Python/Django backend and modern frontend technologies.',
      personalInfo: {
        title: 'Personal Info',
        location: 'Moscow, Russia',
        experience: '2+ months commercial experience',
        age: '19 years old'
      },
      features: {
        fullstack: {
          title: 'Fullstack Development',
          description: 'Creating full-featured web applications using Django, PostgreSQL and modern frontend technologies'
        },
        backend: {
          title: 'Backend Architecture',
          description: 'Designing clean architecture using Redis, Kafka, Celery for scalable solutions'
        },
        devops: {
          title: 'DevOps & Deployment',
          description: 'Setting up Docker containers, CI/CD pipelines and deployment on Linux servers'
        }
      },
      journey: {
        title: 'My Programming Journey',
        intro: 'Programming interests me not only for earning purposes, but also for the soul. Looking for work to improve qualifications and experience, as I previously wrote mainly my own projects.',
        unity: 'started with game development for myself, which gave a good understanding of OOP principles.',
        fullstack: 'moved to web development, mastered frontend technologies.',
        backend: 'now actively developing in the backend part. Main stack: Django, PostgreSQL, Docker, Redis, Kafka, Celery.',
        education: 'studied at SPbPU in the direction "Mathematics and Computer Science", studied higher mathematics, discrete mathematics, C++.'
      }
    },
    skills: {
      title: 'Skills',
      subtitle: 'My technical skills and technologies I work with',
      alwaysLearning: 'Always learning new technologies',
      filters: {
        all: 'All',
        frontend: 'Frontend',
        backend: 'Backend',
        database: 'Database',
        devops: 'DevOps',
        messaging: 'Messaging',
        infrastructure: 'Infrastructure',
        additional: 'Additional',
        education: 'Education'
      }
    },
    projects: {
      title: 'Projects',
      subtitle: 'My latest projects from GitHub',
      viewMore: 'View more on GitHub',
      filters: {
        all: 'All',
        frontend: 'Frontend',
        backend: 'Backend',
        devops: 'DevOps',
        other: 'Other'
      }
    },
    contact: {
      title: 'Get In Touch',
      subtitle: 'Ready for new projects and interesting offers! Contact me in any convenient way.',
      contactInfo: {
        title: 'Contact Information'
      },
      socialNetworks: {
        title: 'Social Networks'
      },
      currentStatus: {
        title: 'Current Status',
        available: 'Available for new projects',
        description: 'Looking for work to improve qualifications and experience. Ready for remote work and interesting projects. Specializing in Python/Django backend development.'
      },
      quickContact: {
        title: 'Quick Contact',
        description: 'The fastest way to contact me is Telegram. I usually respond within a few minutes.',
        button: 'Write to Telegram'
      },
      footer: 'Thanks for visiting! I\'ll be happy to discuss your project. 🚀'
    }
  }
}
