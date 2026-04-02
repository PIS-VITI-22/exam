# HiveMQ MQTT Event-Driven Architecture

> Демонстрація Event-Driven архітектури з використанням HiveMQ MQTT брокера, двох веб-сервісів та WebSocket протоколу для обміну динамічними повідомленнями в реальному часі.

## 📋 Опис проекту

Проект демонструє:
- ✅ Налаштування HiveMQ MQTT брокера
- ✅ Два веб-сервіси на HTML/JS для обміну повідомленнями
- ✅ WebSocket протокол для браузерних клієнтів
- ✅ REST API для публікації повідомлень
- ✅ Крос-протокольна взаємодія (браузер + Postman)
- ✅ TypeScript для серверної частини
- ✅ Docker Compose для оркестрації

## 🏗️ Архітектура

```
┌─────────────────────────────────────────────────────────────┐
│                      Docker Environment                     │
├─────────────────────────────────────────────────────────────┤
│                                                               │
│  ┌──────────────────────────────────────────────────────┐   │
│  │            HiveMQ MQTT Broker                        │   │
│  │  ┌──────────────────────────────────────────────┐   │   │
│  │  │ MQTT (1883)  WebSocket (8080) Dashboard(8888)│   │   │
│  │  └──────────────────────────────────────────────┘   │   │
│  └──────────────────────────────────────────────────────┘   │
│           ▲                    ▲                              │
│           │ MQTT Protocol      │ WebSocket                   │
│           │                    │                              │
│  ┌────────┴────────────────────┴─────────────────────────┐  │
│  │           Node.js Web Server (Express)              │  │
│  │  ┌─────────────────────────────────────────────┐    │  │
│  │  │ :3000 (Web1)  :3001 (Web2)  API Endpoints  │    │  │
│  │  └─────────────────────────────────────────────┘    │  │
│  └────────────────────────────────────────────────────┘  │
│                                                               │
└─────────────────────────────────────────────────────────────┘
        ▲                              ▲                        
        │ HTTP/WebSocket              │ HTTP (Postman)        
        │                              │                      
   ┌────────────────────┐         ┌─────────────┐            
   │  Web Browser       │         │   Postman   │            
   │  Web1 & Web2       │         │   API Tool  │            
   └────────────────────┘         └─────────────┘            
```

## 📁 Структура проекту

```
exam/
├── src/
│   ├── web1/
│   │   └── index.html          # Web Service 1 - MQTT Client
│   ├── web2/
│   │   └── index.html          # Web Service 2 - MQTT Client
│   └── server.ts               # Node.js / Express сервер
├── config/
│   └── hivemq.conf             # HiveMQ конфігурація
├── docker-compose.yml          # Docker Compose для оркестрації
├── package.json                # npm залежності
├── tsconfig.json               # TypeScript конфігурація
└── README.md                   # Цей файл
```

## 🚀 Запуск проекту

### Вимоги
- Docker & Docker Compose
- Альтернативно: Node.js 18+, npm, MQTT брокер

### З Docker Compose (рекомендується)

```bash
# Запуск всіх сервісів
docker-compose up -d

# Перевіркка логів
docker-compose logs -f

# Зупинка сервісів
docker-compose down
```

### Без Docker (локально)

```bash
# Встановлення залежностей
npm install

# Компіляція TypeScript
npm run build

# Запуск серверу (потребує HiveMQ)
npm run dev
```

## 🌐 Доступ до сервісів

| Сервіс | URL | Опис |
|--------|-----|------|
| **Web Service 1** | http://localhost:3000/web1 | MQTT Client (фіолетовий дизайн) |
| **Web Service 2** | http://localhost:3001/web2 | MQTT Client (червоний дизайн) |
| **Main Page** | http://localhost:3000 | Головна сторінка |
| **HiveMQ Dashboard** | http://localhost:8888 | Адміністрування брокера |
| **Health Check** | http://localhost:3000/api/health | Стан здоров'я API |
| **Broker Info** | http://localhost:3000/api/broker/info | Інформація про брокер |
| **Clients List** | http://localhost:3000/api/clients | Список підключених клієнтів |

## 🔌 MQTT Параметри

| Параметр | Значення |
|----------|----------|
| **Host** | localhost або hivemq (в Docker) |
| **MQTT Port** | 1883 |
| **WebSocket Port** | 8080 |
| **WebSocket Path** | /mqtt |
| **Protocol** | MQTT v3.1.1 |

## 📨 Приклади використання

### 1️⃣ Обмін повідомленнями між Web Service 1 та Web Service 2

**Web Service 1:**
1. Підключитися до брокера
2. Підписатися на тему `test/message`
3. Відправити повідомлення в тему `test/message`

**Web Service 2:**
1. Підключитися до брокера
2. Підписатися на тему `test/message`
3. Отримувати повідомлення від Web Service 1

### 2️⃣ Публікація з Postman

**POST** `http://localhost:3000/api/publish`

```json
{
  "topic": "test/message",
  "message": "Hello from Postman!",
  "qos": 1
}
```

### 3️⃣ Перевірка здоров'я API

**GET** `http://localhost:3000/api/health`

```json
{
  "status": "Ok",
  "timestamp": "2024-04-02T12:00:00.000Z",
  "mqtt_broker": "✅ Connected"
}
```

## 🔐 QoS Рівні (Quality of Service)

| Рівень | Назва | Гарантія |
|--------|-------|----------|
| **0** | At most once | Повідомлення може бути втрачено |
| **1** | At least once | Повідомлення буде доставлено, але можлива дублікація |
| **2** | Exactly once | Повідомлення буде доставлено рівно один раз |

## 📚 API Endpoints

### Health Check
```
GET /api/health
```
Повертає стан здоров'я сервісу та статус MQTT брокера.

### Broker Information
```
GET /api/broker/info
```
Повертає інформацію про MQTT брокер та з'єднані клієнти.

### Clients List
```
GET /api/clients
```
Повертає список всіх активних клієнтів та їхню статистику.

### Publish Message
```
POST /api/publish
Content-Type: application/json

{
  "topic": "test/message",
  "message": "Your message content",
  "qos": 1
}
```
Публікує повідомлення в MQTT брокер.

## 🛠️ Розробка

### Компіляція TypeScript
```bash
npm run build
```

### Запуск в режимі розробки
```bash
npm run dev
```

### Запуск Docker контейнерів
```bash
npm run docker:up
npm run docker:down
```

## 🧪 Тестування

### Тест 1: WebSocket з'єднання
1. Відкрити Web Service 1 та Web Service 2
2. Натиснути "Підключитися" на обох
3. Перевірити, що статус змінився на "Підключено"

### Тест 2: Обмін повідомленнями
1. На Web Service 1 натиснути "Підключитися"
2. На Web Service 2 натиснути "Підключитися"
3. На обох підписатися на тему `test/message`
4. На Web Service 1 відправити повідомлення
5. Перевірити, що Web Service 2 отримала повідомлення

### Тест 3: REST API через Postman
1. Запустити Postman
2. Створити POST запит на http://localhost:3000/api/publish
3. На обох Web сервісах підписатися на тему `postman/test`
4. Відправити повідомлення через Postman
5. Перевірити отримання на обох Web сервісах

### Тест 4: Крос-протокольна взаємодія
1. На Web Service 1 відправити повідомлення через WebSocket
2. На Web Service 2 отримати повідомлення через WebSocket
3. Відправити повідомлення через REST API (Postman)
4. Перевірити отримання на обох Web сервісах

## 🐛 Вирішення проблем

### HiveMQ не підключається
- Перевірте, чи запущено Docker контейнер: `docker ps`
- Перевірте логи: `docker-compose logs hivemq`
- Перевірте, чи не зайнятий порт 1883: `netstat -an | grep 1883`

### WebSocket з'єднання не встановлюється
- Перевірте адресу брокера в клієнті
- Перевірте, чи правильний порт WebSocket (8080)
- Перевірте, чи підтримує браузер WebSocket (поточні версії підтримують)

### Повідомлення не доставляються
- Перевірте, чи правильно введена тема
- Перевірте QoS рівень
- Перевірте, чи оба клієнти підключені до одного брокера

## 📖 Додаткові ресурси

- [HiveMQ Docs](https://www.hivemq.com/docs/)
- [MQTT Protocol](https://mqtt.org/)
- [MQTT.js Library](https://github.com/mqttjs/MQTT.js)
- [Express.js](https://expressjs.com/)

## 📝 Примітки

- Проект використовує HiveMQ Community Edition
- WebSocket підтримується на порту 8080
- При важких навантаженнях рекомендується збільшити ресурси Docker контейнера

## 📄 Ліцензія

MIT

---

**Автор:** Демонстраційний проект для навчання Event-Driven архітектури

**Дата:** Квітень 2026
