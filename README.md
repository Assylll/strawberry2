# Клубничка — Vercel + Redis

Что внутри:
- `index.html` — готовый фронтенд
- `api/db.js` — серверная функция для хранения данных в Upstash Redis
Как задеплоить:
1. Создай Redis в Upstash.
2. В Vercel Project Settings → Environment Variables добавь:
   - `UPSTASH_REDIS_REST_URL`
   - `UPSTASH_REDIS_REST_TOKEN`
3. Загрузи эту папку в Vercel как проект.

Файл `vercel.json` не нужен для базового деплоя: Vercel сам подхватит `index.html` и `api/db.js`.

Приложение будет читать и сохранять весь JSON состояния через Redis, а логин/пароль “Запомнить меня” останется в браузере.
# strawberry2
# asadads
# asadads
# asadads
