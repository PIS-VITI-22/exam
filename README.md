# Test 22 — Event-Driven Architecture with MQTT

## Мета роботи

Продемонструвати розуміння Event-Driven архітектури за допомогою MQTT-брокера Mosquitto та двох веб-клієнтів, які обмінюються повідомленнями в реальному часі.

## Використані технології

- Docker
- Docker Compose
- Eclipse Mosquitto MQTT Broker
- HTML
- JavaScript
- MQTT.js
- Nginx
- Postman

## Запуск проєкту

```bash
docker compose up -d
```

Після запуску доступні сервіси:

- Web Client 1: http://localhost:8081
- Web Client 2: http://localhost:8082
- MQTT Broker TCP: localhost:1883
- MQTT Broker WebSocket: ws://localhost:9001

## Як працює система

У системі використовується MQTT-брокер Mosquitto.

Два веб-клієнти підключаються до брокера через WebSocket-порт 9001.

Обидва клієнти підписані на один topic:

```txt
exam/messages
```

Коли один клієнт надсилає повідомлення, воно публікується в MQTT topic. Інший клієнт одразу отримує це повідомлення в реальному часі.

Також повідомлення можна надсилати через Postman, використовуючи MQTT-протокол через порт 1883.

## Перевірка через браузер

1. Відкрити Web Client 1:

```txt
http://localhost:8081
```

2. Відкрити Web Client 2:

```txt
http://localhost:8082
```

3. Написати повідомлення у Web Client 1.

4. Перевірити, що повідомлення з’явилося у Web Client 2.

5. Написати повідомлення у Web Client 2.

6. Перевірити, що повідомлення з’явилося у Web Client 1.

## Перевірка через Postman

У Postman потрібно створити MQTT-запит:

- Protocol: MQTT
- Host: localhost
- Port: 1883
- Topic:

```txt
exam/messages
```

Payload example:

```json
{
  "sender": "Postman",
  "message": "Hello from Postman",
  "time": "test"
}
```

Після відправки повідомлення воно повинно з’явитися в обох браузерних клієнтах.

## Зупинка проєкту

```bash
docker compose down
```

## Висновок

У результаті роботи було реалізовано просту Event-Driven систему, у якій компоненти взаємодіють через події. MQTT-брокер Mosquitto виконує роль посередника між клієнтами. Веб-клієнти не звертаються напряму один до одного, а публікують та отримують повідомлення через topic. Це демонструє принцип слабкої зв’язаності компонентів, характерний для Event-Driven архітектури.
