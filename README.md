# Spectra Market — Telegram WebApp (Starter)

Готовый минимальный проект для авторизации через Telegram WebApp.

## Локальный запуск
1) Установи Vercel CLI: `npm i -g vercel`
2) В корне создай `.env` в настройках Vercel (на локали можно `vercel env add`):
   - `BOT_TOKEN` — токен бота из BotFather
3) Запусти: `vercel dev`

Открой `http://localhost:3000` (для корректной работы WebApp открой из Telegram, либо тестируй подпись через POST на `/api/auth/telegram`).

## Деплой
1) Залей репозиторий на GitHub
2) Импортируй в Vercel → задай переменную окружения `BOT_TOKEN`
3) Открой домен проекта, укажи его в BotFather (например, через /setdomain и /setmenubutton)

## Где менять
- `index.html`: верстка и клиентская логика. Укажи `BOT_USERNAME` вверху файла.
- `api/auth/telegram.js`: проверка подписи и заготовка под создание профиля (вставь upsert в БД).

Удачи!
