# Final Exam

> Final exam for checking student knowledge and practical skills

## Test 23:

### Directory Structure
> Продемонструвати розуміння Event-Driven архітектури. А саме налаштувати базової конфігурацію сервісу MQTT-брокер EMQX, розгорнувши два веб-сервіси на HTML/JS для обміну динамічними повідомленнями в реальному часі. Продемонстровано успішну крос-протокольну взаємодію між браузерними клієнтами та Postman. Відповідно до структури наведеної нище.

```
├── exam
│   ├── src
│   │   ├── web1 
│   │   │   ├── index.html
│   │   ├── web2 
│   │   │   ├── index.html  
│   ├── emqx.conf  
│   ├── docker-compose.yml
│   ├── .editorconfig
│   ├── .gitignore
│   ├── package.json
│   ├── README.md
└──
```

---

## Опис

Проєкт демонструє **Event-Driven архітектуру** на основі протоколу MQTT:

- **EMQX 5** — відкритий MQTT-брокер, що підтримує одночасно TCP (порт `1883`) та WebSocket (порт `8083`).  
- **Web1 (Publisher)** — браузерний клієнт, який надсилає повідомлення до брокера через WebSocket.  
- **Web2 (Subscriber)** — браузерний клієнт, який підписується на топіки та отримує повідомлення в реальному часі.  
- **Postman** — крос-протокольна взаємодія: публікація через нативний MQTT TCP-з'єднання на той самий топік.

```
  Postman                   Web1 (Publisher)
  (MQTT TCP :1883)          (WS :8083)
        │                        │
        └──────> EMQX ←──────────┘
                   │
                   └──────> Web2 (Subscriber)
                             (WS :8083)
```

### Порти

| Сервіс        | URL                            | Призначення              |
|---------------|--------------------------------|--------------------------|
| EMQX TCP      | `mqtt://localhost:1883`        | Postman / MQTT-клієнти   |
| EMQX WS       | `ws://localhost:8083/mqtt`     | Браузерні клієнти        |
| EMQX Dashboard| http://localhost:18083         | Адміністрування (admin / public) |
| Web1          | http://localhost:8081          | Publisher                |
| Web2          | http://localhost:8082          | Subscriber               |

---

## Запуск

### Вимоги
- [Docker](https://www.docker.com/) та Docker Compose

### Кроки

```bash
# 1. Запустити всі сервіси
npm start
# або напряму:
docker compose up -d

# 2. Відкрити веб-клієнти
npm run open

# 3. Переглянути логи
npm run logs

# 4. Зупинити
npm stop
```

### Покрокове використання

1. Відкрийте **Web2** (http://localhost:8082) → натисніть **Підключити** → **Підписатись** на топік `exam/messages`.  
2. Відкрийте **Web1** (http://localhost:8081) → натисніть **Підключити** → введіть повідомлення → **Надіслати**.  
3. Повідомлення з'явиться у Web2 в режимі реального часу.

---

## Крос-протокольна взаємодія з Postman

1. У Postman відкрийте **New → MQTT Request**.  
2. URL: `mqtt://localhost:1883` → **Connect**.  
3. Топік: `exam/messages`, тіло: довільний текст → **Publish**.  
4. Повідомлення надійде у **Web2**, незважаючи на різні протоколи (TCP vs WebSocket) — EMQX прозоро маршрутизує між ними.
