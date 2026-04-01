# Event-Driven Architecture з ActiveMQ

> Test 22 — Демонстрація Event-Driven архітектури з базовою конфігурацією ActiveMQ,
> двома веб-сервісами (Publisher / Subscriber) та крос-протокольною взаємодією через STOMP WebSocket.

---

## Архітектура

```
┌──────────────┐   STOMP/WS(:61614)  ┌─────────────────────┐   STOMP/WS   ┌──────────────┐
│   Web1:8081  │ ──── publish ──────► │  ActiveMQ           │ ── deliver ► │  Web2:8082   │
│  (Publisher) │                      │  STOMP transport    │              │ (Subscriber) │
└──────────────┘                      │  Topic: events.>    │              └──────────────┘
                                      └─────────────────────┘
                                               │
                                      ┌────────┴────────┐
                                      │ Web Admin UI    │
                                      │  :8161          │
                                      └─────────────────┘
```

**Протокол взаємодії:** STOMP over WebSocket (порт 61614)
**Destination:** Topic `events.>` (wildcard підписка)
**Крос-протокольність:** браузер (STOMP/WS) ↔ Postman (REST API / STOMP)

---

## Структура проекту

```
exam/
└── src/
    ├── web1/
    │   └── index.html         # Publisher — надсилає повідомлення до ActiveMQ
    ├── web2/
    │   └── index.html         # Subscriber — отримує повідомлення з ActiveMQ
    ├── <mqtt>.conf            # Конфігурація ActiveMQ (XML)
    ├── docker-compose.yml     # Оркестрація: activemq, web1, web2
    ├── .editorconfig
    ├── .gitignore
    ├── package.json
    └── README.md
```

---

## Запуск

### Передумови
- Docker + Docker Compose

### 1. Запустити всі сервіси

```bash
cd src
docker-compose up -d
```

### 2. Відкрити у браузері

| Сервіс | URL | Опис |
|--------|-----|------|
| Web1 (Publisher) | http://localhost:8081 | Надсилає повідомлення |
| Web2 (Subscriber) | http://localhost:8082 | Отримує повідомлення в реальному часі |
| ActiveMQ Web UI | http://localhost:8161 | admin / admin |

---

## Тестування

### Крок 1 — Браузер (Web1 → Web2)
1. Відкрий **http://localhost:8081** (Web1) та **http://localhost:8082** (Web2)
2. Web2 автоматично підписується на `topic/events.>`
3. На Web1 заповни повідомлення та натисни **📤 Надіслати**
4. Web2 отримає повідомлення миттєво

### Крок 2 — Postman (крос-протокольна взаємодія)

**Метод 1: через ActiveMQ REST API**
```
POST http://localhost:8161/api/message/events.postman?type=topic
Authorization: Basic admin admin
Content-Type: application/json

{"from": "Postman", "message": "Привіт від Postman!", "timestamp": "2024-01-01T00:00:00Z"}
```

**Метод 2: через STOMP WebSocket у Postman**
- URL: `ws://localhost:61614/stomp`
- STOMP frame: `SEND`, destination: `/topic/events.postman`

Web2 отримає повідомлення в реальному часі незалежно від методу.

---

## Конфігурація ActiveMQ

| Параметр | Значення |
|----------|---------|
| OpenWire (AMQP) | 61616 |
| STOMP | 61613 |
| STOMP over WebSocket | 61614 |
| MQTT | 1883 |
| Web Admin UI | 8161 |
| Credentials | admin / admin |

---

## Технологічний стек

- **ActiveMQ 5.15** — message broker
- **STOMP over WebSocket** — протокол для браузерних клієнтів
- **stomp.js** — клієнтська JavaScript бібліотека
- **Docker Compose** — оркестрація контейнерів
- **Nginx Alpine** — статичний веб-сервер для HTML/JS