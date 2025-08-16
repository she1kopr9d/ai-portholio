# Этап 1: сборка проекта
FROM node:20 AS build
WORKDIR /app

COPY package*.json ./
RUN npm install

COPY . .
RUN npm run build

# Этап 2: запуск через Nginx
FROM nginx:alpine
COPY --from=build /app/dist /usr/share/nginx/html

# Кастомный конфиг (если нужен SPA-роутинг или API-прокси)
COPY nginx.conf /etc/nginx/conf.d/default.conf

EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]