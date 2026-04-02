# Примери тестування MQTT з Postman

## 1. Перевірка здоров'я API

### Request

```
GET http://localhost:3000/api/health
```

### Response

```json
{
  "status": "Ok",
  "timestamp": "2024-04-02T12:00:00Z",
  "mqtt_broker": "✅ Connected"
}
```

---

## 2. Отримання інформації про MQTT брокер

### Request

```
GET http://localhost:3000/api/broker/info
```

### Response

```json
{
  "broker": "HiveMQ",
  "protocol": "MQTT v3.1.1",
  "port": 1883,
  "websocket_port": 8080,
  "websocket_path": "/mqtt",
  "status": "connected",
  "clients_count": 2
}
```

---

## 3. Отримання списку підключених клієнтів

### Request

```
GET http://localhost:3000/api/clients
```

### Response

```json
{
  "count": 2,
  "clients": [
    {
      "id": "web1-client",
      "connected": true,
      "subscriptions": ["test/message", "test/status"],
      "messages": {
        "sent": 5,
        "received": 3
      }
    },
    {
      "id": "web2-client",
      "connected": true,
      "subscriptions": ["test/message", "test/status"],
      "messages": {
        "sent": 3,
        "received": 5
      }
    }
  ]
}
```

---

## 4.Publикація простого повідомлення

### Request

```
POST http://localhost:3000/api/publish
Content-Type: application/json

{
  "topic": "test/message",
  "message": "Hello from Postman!",
  "qos": 1
}
```

### Response

```json
{
  "success": true,
  "message": "Message published successfully",
  "topic": "test/message",
  "qos": 1,
  "timestamp": "2024-04-02T12:00:00Z"
}
```

---

## 5. Публікація JSON структури

### Request

```
POST http://localhost:3000/api/publish
Content-Type: application/json

{
  "topic": "test/status",
  "message": "{\"service\": \"postman\", \"status\": \"online\", \"cpu\": 45.2, \"memory\": 512}",
  "qos": 2
}
```

### Response

```json
{
  "success": true,
  "message": "Message published successfully",
  "topic": "test/status",
  "qos": 2,
  "timestamp": "2024-04-02T12:00:00Z"
}
```

---

## 6. Публікація з низьким QoS

### Request

```
POST http://localhost:3000/api/publish
Content-Type: application/json

{
  "topic": "system/heartbeat",
  "message": "{\"uptime\": 3600, \"active_connections\": 10}",
  "qos": 0
}
```

---

## 7. Публікація сповіщення про помилку

### Request

```
POST http://localhost:3000/api/publish
Content-Type: application/json

{
  "topic": "alerts/error",
  "message": "{\"level\": \"error\", \"message\": \"Database connection failed\", \"service\": \"api\", \"timestamp\": \"2024-04-02T12:00:00Z\"}",
  "qos": 2
}
```

---

## 8. Публікація попередження

### Request

```
POST http://localhost:3000/api/publish
Content-Type: application/json

{
  "topic": "alerts/warning",
  "message": "{\"level\": \"warning\", \"message\": \"High memory usage\", \"value\": 85.5, \"threshold\": 80}",
  "qos": 1
}
```

---

## 9. Публікація запиту з ідентифікатором

### Request

```
POST http://localhost:3000/api/publish
Content-Type: application/json

{
  "topic": "test/request",
  "message": "{\"id\": \"req-12345\", \"type\": \"getData\", \"resource\": \"users\", \"filters\": {\"active\": true}}",
  "qos": 1
}
```

---

## 10. Публікація відповіді на запит

### Request

```
POST http://localhost:3000/api/publish
Content-Type: application/json

{
  "topic": "test/response",
  "message": "{\"id\": \"req-12345\", \"status\": \"success\", \"data\": {\"users\": [{\"id\": 1, \"name\": \"John\", \"email\": \"john@example.com\"}, {\"id\": 2, \"name\": \"Jane\", \"email\": \"jane@example.com\"}]}}",
  "qos": 1
}
```

---

## Цикл тестування

### Сценарій 1: Обмін повідомленнями

1. На Web Service 1 та Web Service 2 підключитися до брокера
2. На обох підписатися на тему `test/message`
3. Публікувати повідомлення через Postman в `test/message`
4. Перевірити, що обидва клієнти отримали повідомлення

### Сценарій 2: Запит-Відповідь

1. На Web Service 1 і Web Service 2 підключитися
2. На Web Service 1 підписатися на `test/request`
3. На Web Service 2 підписатися на `test/response`
4. Публікувати запит через Postman в `test/request` з ідентифікатором
5. Публікувати відповідь через Postman в `test/response` з відповідним ID
6. Перевірити отримання на відповідних клієнтах

### Сценарій 3: Системні сповіщення

1. На обох Web сервісах підписатися на `alerts/#`
2. Публікувати помилку через Postman в `alerts/error`
3. Публікувати попередження через Postman в `alerts/warning`
4. Перевірити отримання обох сповіщень на обох клієнтах

---

## Налаштування Postman колекції

### Переменні середовища

```json
{
  "api_base_url": "http://localhost:3000",
  "mqtt_host": "localhost",
  "mqtt_port": 8080
}
```

### Pre-request Script

```javascript
// Встановити timestamp для повідомлення
pm.environment.set("timestamp", new Date().toISOString());
```

### Test Script

```javascript
// Перевірка успішної публікації
pm.test("Status code is 200", function () {
  pm.response.to.have.status(200);
});

pm.test("Response has success flag", function () {
  var jsonData = pm.response.json();
  pm.expect(jsonData.success).to.be.true;
});

pm.test("Topic in response", function () {
  var jsonData = pm.response.json();
  pm.expect(jsonData).to.have.property('topic');
});
```

---

**Примітка:** Всі приклади використовують локальне середовище. Для продакшену замініть `localhost` на IP адресу серверу.

**Останнє оновлення:** Квітень 2, 2026
