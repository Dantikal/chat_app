# Chat Mobile App

Full-stack чат-приложение (как Telegram/WhatsApp) с Django REST Framework бэкендом и React Native Expo фронтендом.

## Структура проекта

```
chat_mobile_app/
├── backend/          # Django REST Framework API + WebSocket
│   ├── config/       # Настройки Django проекта
│   ├── accounts/     # Пользователи, авторизация, поиск
│   ├── chat/         # Беседы, сообщения, WebSocket
│   └── manage.py
├── frontend/         # React Native Expo приложение
│   ├── app/          # Expo Router экраны
│   │   ├── (tabs)/   # Табы: чаты, профиль
│   │   ├── chat/     # Экран чата
│   │   ├── login.js
│   │   ├── register.js
│   │   └── search.js
│   └── src/
│       ├── api/      # Axios клиент
│       └── context/  # Auth контекст
└── README.md
```

## Функции

- Регистрация / Авторизация (JWT)
- Список чатов с последними сообщениями
- Поиск пользователей по username / имени
- Отправка / получение сообщений в реальном времени (WebSocket)
- Индикатор "печатает..."
- Статус онлайн
- Счётчик непрочитанных сообщений
- Профиль пользователя

## Запуск Backend

```bash
cd backend
python -m venv venv
source venv/bin/activate   # macOS/Linux
pip install -r requirements.txt
python manage.py makemigrations accounts chat
python manage.py migrate
python manage.py createsuperuser
python manage.py runserver
```

API доступно по адресу: http://127.0.0.1:8000/api/

### API Endpoints

| Метод | URL | Описание |
|-------|-----|----------|
| POST | /api/accounts/register/ | Регистрация |
| POST | /api/accounts/login/ | Авторизация (JWT) |
| GET | /api/accounts/profile/ | Профиль |
| GET | /api/accounts/search/?q=... | Поиск пользователей |
| GET | /api/chat/conversations/ | Список чатов |
| POST | /api/chat/conversations/create/ | Создать чат |
| GET | /api/chat/conversations/{id}/messages/ | Сообщения |
| POST | /api/chat/conversations/{id}/messages/create/ | Отправить сообщение |

## Запуск Frontend

```bash
cd frontend
npm install
npx expo start
```

> **Важно**: Для тестирования на физическом устройстве замените `127.0.0.1` в файле
> `frontend/src/api/client.js` на IP-адрес вашего компьютера в локальной сети.
