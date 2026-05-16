# Тест 24 — HiveMQ MQTT Broker

Event-Driven архітектура на базі **HiveMQ Community Edition**.
Два браузерних клієнти обмінюються повідомленнями в реальному часі через MQTT WebSocket.

## Структура

```
src/
├── web1/index.html   ← Publisher (публікує в топік)
└── web2/index.html   ← Subscriber (підписується на топік)

hivemq.conf           ← конфіг брокера (TCP 1883 + WS 8000)
docker-compose.yml
```

## Запуск

```bash
docker-compose up -d
```

| Сервіс | URL |
|--------|-----|
| Web1 (Publisher)  | http://localhost:3001 |
| Web2 (Subscriber) | http://localhost:3002 |
| MQTT TCP | localhost:1883 |
| MQTT WebSocket | ws://localhost:8000/mqtt |

## Як тестувати

1. Відкрити **Web2** — підписатись на топік `chat/#`
2. Відкрити **Web1** — надіслати повідомлення в топік `chat/room1`
3. Повідомлення з'явиться у Web2 в реальному часі
<img width="1394" height="602" alt="Знімок екрана 2026-05-16 103726" src="https://github.com/user-attachments/assets/bde6ef44-4f9d-48a2-9cd7-949357a4730e" />

### Тест через Postman

- Новий WebSocket запит: `ws://localhost:8000/mqtt`
- Підключитись, надіслати MQTT PUBLISH пакет вручну або використати MQTT-клієнт у Postman
<img width="606" height="647" alt="image" src="https://github.com/user-attachments/assets/1cf1f550-1958-4d70-80a8-9a05f771eacd" />

## Зупинка

```bash
docker-compose down
```
