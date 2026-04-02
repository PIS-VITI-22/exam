# MQTT Topics Documentation

## Структура тем

Теми MQTT організовані за ієрархічною структурою з використанням `/` як розділювача.

### Основні теми

#### `test/message`
**Опис:** Основна тема для обміну тестовими повідомленнями між клієнтами

**Видавці:** Web Service 1, Web Service 2, Postman
**Підписники:** Web Service 1, Web Service 2, Admin Service

**Приклад повідомлення:**
```json
{
  "sender": "web1-client",
  "content": "Hello from Web Service 1",
  "timestamp": "2024-04-02T12:00:00Z"
}
```

---

#### `test/status`
**Опис:** Статус сервісів та клієнтів

**Видавці:** Server (Admin Service)
**Підписники:** Web Service 1, Web Service 2, Monitoring Tools

**Приклад повідомлення:**
```json
{
  "service": "web1",
  "status": "online",
  "connections": 2,
  "timestamp": "2024-04-02T12:00:00Z"
}
```

---

#### `test/request`
**Опис:** Запити від клієнтів до сервісу

**Видавці:** Web Service 1, Web Service 2
**Підписники:** Server (Admin Service)

**Приклад повідомлення:**
```json
{
  "id": "req-001",
  "type": "getData",
  "data": {
    "resource": "users"
  }
}
```

---

#### `test/response`
**Опис:** Відповіді сервісу на запити

**Видавці:** Server (Admin Service)
**Підписники:** Web Service 1, Web Service 2

**Приклад повідомлення:**
```json
{
  "id": "req-001",
  "status": "success",
  "data": {
    "users": [
      { "id": 1, "name": "User 1" }
    ]
  }
}
```

---

#### `alerts/warning`
**Опис:** Сповіщення про попередження

**Видавці:** Server (Admin Service)
**Підписники:** Web Service 1, Web Service 2, Monitoring Tools

**Приклад повідомлення:**
```json
{
  "level": "warning",
  "message": "High CPU usage detected",
  "value": 85.5,
  "timestamp": "2024-04-02T12:00:00Z"
}
```

---

#### `alerts/error`
**Опис:** Сповіщення про помилки

**Видавці:** Server (Admin Service), Clients
**Підписники:** Web Service 1, Web Service 2, Logging Service

**Приклад повідомлення:**
```json
{
  "level": "error",
  "message": "Connection failed",
  "service": "database",
  "timestamp": "2024-04-02T12:00:00Z"
}
```

---

#### `system/heartbeat`
**Опис:** Пульс системи для моніторингу живих сервісів

**Видавці:** All Services
**Підписники:** Monitoring Service, Admin Dashboard

**Приклад повідомлення:**
```json
{
  "service": "server",
  "uptime": 3600,
  "memory": 128,
  "cpu": 45.2,
  "timestamp": "2024-04-02T12:00:00Z"
}
```

---

## Шаблони підписок

### Підписка на всі повідомлення в категорії

```
test/#          - Всі теми в test/
alerts/#        - Всі теми в alerts/
system/#        - Всі теми в system/
```

### Підписка з шаблонами

```
test/+          - test/message, test/status, test/request
test/*/data     - test/user/data, test/service/data
```

---

## QoS Рекомендації

| Тема | QoS | Причина |
|------|-----|---------|
| `test/message` | 1 | Важливо забезпечити доставку, але дублікація допустима |
| `test/status` | 0 | Статус постійно оновлюється, втрата не критична |
| `test/request` | 1 | Запити мають бути доставлені |
| `test/response` | 1 | Відповіді мають бути доставлені |
| `alerts/error` | 2 | Помилки мають бути доставлені рівно один раз |
| `system/heartbeat` | 0 | Частий сигнал, втрата не критична |

---

## Retain сповідомлень

### Теми з Retain

- `test/status` - Зберігати останній статус для нових підписників
- `system/config` - Зберігати конфігурацію сервісу

### Теми без Retain

- `test/message` - Не зберігати повідомлення
- `test/request` - Запити мають бути обробленні негайно
- `alerts/*` - Не зберігати сповіщення
- `system/heartbeat` - Не зберігати пульс

---

## Приклади використання з curl/Postman

### Публікація повідомлення

```bash
curl -X POST http://localhost:3000/api/publish \
  -H "Content-Type: application/json" \
  -d '{
    "topic": "test/message",
    "message": "Hello MQTT!",
    "qos": 1
  }'
```

### Публікація з даними JSON

```bash
curl -X POST http://localhost:3000/api/publish \
  -H "Content-Type: application/json" \
  -d '{
    "topic": "test/status",
    "message": "{\"service\": \"web1\", \"status\": \"online\"}",
    "qos": 1
  }'
```

---

## Монітор для всіх тем

### Postman експорт

```json
{
  "topic": "#",
  "message": "",
  "qos": 0
}
```

Це дозволить отримати всі повідомлення з усіх тем.

---

## Безпека тем

### Рекомендації

1. **Не публікуйте конфіденційні дані** в污яких темах
2. **Використовуйте QoS 2** для критичних даних
3. **Обмежуйте доступ** через ACL список
4. **Кодуйте повідомлення**, якщо потрібна шифрування
5. **Використовуйте уникальні clientId** для трекування

---

## Розширення тем

Для додавання нових тем:

1. Документуйте на цій сторінці
2. Прозуміюйте структуру маршруту
3. Обговоріть QoS та Retain налаштування
4. Оновіть sermices для підписки/видавництво
5. Додайте в системи моніторингу

---

**Остання оновлення:** Квітень 2, 2026
