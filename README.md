# Final Exam

> Final exam for checking student knowledge and practical skills

## Test 1:

### Directory Structure
> Продемонструвати розуміння Event-Driven архітектури. А саме налаштувати базової конфігурацію сервісу  Kafka, розгорнувши два веб-сервіси на HTML/JS для обміну динамічними повідомленнями в реальному часі. Продемонстровано успішну крос-протокольну взаємодію між браузерними клієнтами та Postman. Відповідно до структури наведеної нище.

```
├── exam
│   ├── src
│   │   ├── web1 
│   │   │   ├── index.html
│   │   ├── web2 
│   │   │   ├── index.html  
│   ├── <message>.conf  
│   ├── docker-compose.yml
│   ├── .editorconfig
│   ├── .gitignore
│   ├── package.json
│   ├── README.md
└──

```
## Test 2:

### Directory Structure
> Продемонструвати розуміння Event-Driven архітектури. А саме налаштувати базової конфігурацію сервісу  RabbitMQ, розгорнувши два веб-сервіси на HTML/JS для обміну динамічними повідомленнями в реальному часі. Продемонстровано успішну крос-протокольну взаємодію між браузерними клієнтами та Postman. Відповідно до структури наведеної нище.

```
├── exam
│   ├── src
│   │   ├── web1 
│   │   │   ├── index.html
│   │   ├── web2 
│   │   │   ├── index.html  
│   ├── <message>.conf  
│   ├── docker-compose.yml
│   ├── .editorconfig
│   ├── .gitignore
│   ├── package.json
│   ├── README.md
└──

```

## Test 3:

### Directory Structure
> Продемонструвати розуміння Event-Driven архітектури. А саме налаштувати базової конфігурацію сервісу  ActiveMQ, розгорнувши два веб-сервіси на HTML/JS для обміну динамічними повідомленнями в реальному часі. Продемонстровано успішну крос-протокольну взаємодію між браузерними клієнтами та Postman. Відповідно до структури наведеної нище.

```

├── exam
│   ├── src
│   │   ├── web1 
│   │   │   ├── index.html
│   │   ├── web2 
│   │   │   ├── index.html  
│   ├── <message>.conf  
│   ├── docker-compose.yml
│   ├── .editorconfig
│   ├── .gitignore
│   ├── package.json
│   ├── README.md
└──

```

---

## 🚀 Test 2 (RabbitMQ) та Test 3 (ActiveMQ) - Практичний гайд запуску

### 📋 Передумови

- Python 3.x встановлений
- Браузер (Chrome, Firefox, Edge)
- Постман (опціонально, для тестування WebSocket)
- RabbitMQ та ActiveMQ брокери доступні (в мережі / локально)

### ✅ Для запуску БЕЗ Docker:

#### 1. Запуск локального HTTP-сервера

Відкрий термінал у папці проєкту:

```bash
cd c:\Users\kolab\OneDrive\Desktop\Baza_exam\exam
python -m http.server 8000
```

После того як сервер запуститься, отримаєш:
```
Serving HTTP on 0.0.0.0 port 8000 (http://0.0.0.0:8000/) ...
```

#### 2. Перевірка доступу до сторінок

У новому терміналі (коли першотерміналь працює):

```bash
curl -I http://localhost:8000/src/web1/index.html
curl -I http://localhost:8000/src/web2/index.html
```

Очікуваний результат:
```
HTTP/1.0 200 OK
```

#### 3. Налаштування з'єднання до брокерів

Відкрий файл `src/config.js` та уважно вкажи хости/порти твоїх RabbitMQ та ActiveMQ:

```javascript
window.brokerConfig = {
  rabbit: {
    wsUrl: 'ws://localhost:15674/ws',      /* ← заміни на твій RabbitMQ хост */
    username: 'guest',
    password: 'guest',
    queue: '/queue/rabbit-test2'
  },
  activemq: {
    wsUrl: 'ws://localhost:61614/stomp',   /* ← заміни на твій ActiveMQ хост */
    username: 'admin',
    password: 'admin',
    queue: '/queue/activemq-test3'
  }
};
```

#### 4. Відкрий сторінки в браузері

- **Test 2 (RabbitMQ)**: `http://localhost:8000/src/web1/index.html`
- **Test 3 (ActiveMQ)**: `http://localhost:8000/src/web2/index.html`

Додатково (якщо брокери підтримують WebUI):
- RabbitMQ Management: `http://localhost:15672` (guest/guest)
- ActiveMQ Console: `http://localhost:8161` (admin/admin)

---

### 🧪 Тестування функціональності

#### Сценарій 1: Одна сторінка (базова перевірка)

1. Відкрий `web1/index.html`
2. Натисни `Пiдключитись`
3. Очікуй в логі: `Підключено: ...`
4. Введи текст: "Тест повідомлення"
5. Натисни `Вiдправити`
6. Очікуй в логі: `Відправлено: ...` + можливо `Від RabbitMQ: ...`

**Успіх**: Повідомлення відображається в журналі.

---

#### Сценарій 2: Крос-клієнт (браузер ↔ браузер)

1. Відкрий дві вкладки:
   - Вкладка A: `http://localhost:8000/src/web1/index.html`
   - Вкладка B: `http://localhost:8000/src/web1/index.html` (або web2 з інших брокерів)

2. На обох натисни `Пiдключитись`

3. На вкладці A: слово "Hello" → `Вiдправити`

4. На вкладці B: очікуй `Від RabbitMQ: Hello`

**Успіх**: Один браузер видить повідомлення іншого через брокер.

---

#### Сценарій 3: Крос-протокольність (Postman + браузер)

##### Для RabbitMQ:

1. Відкрий Postman
2. Нова таб → WebSocket
3. URL: `ws://localhost:15674/ws`
4. Натисни `Connect`
5. Надіслати STOMP-команду (за потреби адаптуй для твого брокера):
   ```
   CONNECT
   accept-version:1.2
   host:localhost
   login:guest
   passcode:guest
   
   
   ```
6. Надішли SUBSCRIBE:
   ```
   SUBSCRIBE
   id:sub-0
   destination:/queue/rabbit-test2
   
   
   ```
7. Надіслай SEND:
   ```
   SEND
   destination:/queue/rabbit-test2
   
   Привiт з Postman
   ```

8. Переключись на вкладку` web1/index.html` → очікуй в логі: `Від RabbitMQ: Привiт з Postman`

##### Для ActiveMQ:

Те ж саме, але:
- URL: `ws://localhost:61614/stomp`
- Queue: `/queue/activemq-test3`
- Credentials: `admin/admin`

**Успіх**: Повідомлення з Postman (TCP) отримане на JS-клієнті.

---

### 🔍 Діагностика помилок

| Помилка | Причина | Рішення |
|---------|---------|--------|
| `WebSocket is closed` | Брокер недоступний | Перевір хост/порт у `config.js` |
| `Помилка: Error: Network error` | З'єднання заблоковане | Перевір firewall, WebSocket порти |
| HTTP 404 при curl | Сервер не запущено | Запусти `python -m http.server 8000` |
| `CONNECT frame` error | Невірні креденшали | Перевір user/pass у `config.js` |

---

### 📊 Очікувані результати для залік

✅ **RabbitMQ (Test 2)**:
- Веб-інтерфейс web1 с STOMP-клієнтом на базі JS
- Черга `/queue/rabbit-test2` активна
- Кросс-браузерна передача повідомлень
- STOMP WebSocket на порті 15674

✅ **ActiveMQ (Test 3)**:
- Веб-інтерфейс web2 з STOMP-клієнтом на базі JS
- Черга `/queue/activemq-test3` активна
- Кросс-браузерна передача повідомлень
- STOMP WebSocket на порті 61614

✅ **Крос-протокольність**:
- Postman WebSocket → JavaScript клієнт (RabbitMQ)
- Postman WebSocket → JavaScript клієнт (ActiveMQ)
- Повідомлення успішно доставлені

---

## Test 4:

> Реалізовати породжуючий патерн factory, Використовуючи мову програмування Typescript. Відповідно до структури наведеної нище.

### Directory Structure

```
├── exam
│   ├── src
│   │   ├── creational
│   │   │   ├── factory
│   ├── examples
│   ├── .editorconfig
│   ├── .gitignore
│   ├── package.json
│   ├── README.md
└──

```

## Test 5:

> Реалізовати породжуючий патерн factory-method, Використовуючи мову програмування Typescript. Відповідно до структури наведеної нище.

### Directory Structure

```
├── exam
│   ├── src
│   │   ├── creational
│   │   │   ├── factory-method
│   ├── examples
│   ├── .editorconfig
│   ├── .gitignore
│   ├── package.json
│   ├── README.md
└──

```
## Test 6:

> Реалізовати породжуючий патерн builder, Використовуючи мову програмування Typescript. Відповідно до структури наведеної нище.

### Directory Structure

```
├── exam
│   ├── src
│   │   ├── creational
│   │   │   ├── builder
│   ├── examples
│   ├── .editorconfig
│   ├── .gitignore
│   ├── package.json
│   ├── README.md
└──

```
## Test 7:

> Реалізовати породжуючий патерн singleton, Використовуючи мову програмування Typescript. Відповідно до структури наведеної нище.

### Directory Structure

```
├── exam
│   ├── src
│   │   ├── creational
│   │   │   ├── singleton
│   ├── examples
│   ├── .editorconfig
│   ├── .gitignore
│   ├── package.json
│   ├── README.md
└──

```
## Test 8:

> Реалізовати структурний патерн adapter, Використовуючи мову програмування Typescript. Відповідно до структури наведеної нище.

### Directory Structure

```
├── exam
│   ├── src
│   │   ├── structural
│   │   │   ├── adapter
│   ├── examples
│   ├── .editorconfig
│   ├── .gitignore
│   ├── package.json
│   ├── README.md
└──

```
## Test 9:

> Реалізовати структурний патерн facade, Використовуючи мову програмування Typescript. Відповідно до структури наведеної нище.

### Directory Structure

```
├── exam
│   ├── src
│   │   ├── structural
│   │   │   ├── facade
│   ├── examples
│   ├── .editorconfig
│   ├── .gitignore
│   ├── package.json
│   ├── README.md
└──

```
## Test 10:

> Реалізовати структурний патерн decorator, Використовуючи мову програмування Typescript. Відповідно до структури наведеної нище.

### Directory Structure

```
├── exam
│   ├── src
│   │   ├── structural
│   │   │   ├── decorator
│   ├── examples
│   ├── .editorconfig
│   ├── .gitignore
│   ├── package.json
│   ├── README.md
└──

```
## Test 11:

> Реалізовати поведінковий патерн strategy, Використовуючи мову програмування Typescript. Відповідно до структури наведеної нище.

### Directory Structure

```
├── exam
│   ├── src
│   │   ├── behavioral
│   │   │   ├── strategy
│   ├── examples
│   ├── .editorconfig
│   ├── .gitignore
│   ├── package.json
│   ├── README.md
└──

```

## Test 12:

> Реалізовати поведінковий патерн observer, Використовуючи мову програмування Typescript. Відповідно до структури наведеної нище.

### Directory Structure

```
├── exam
│   ├── src
│   │   ├── behavioral
│   │   │   ├── observer
│   ├── examples
│   ├── .editorconfig
│   ├── .gitignore
│   ├── package.json
│   ├── README.md
└──

```

## Test 13:

> Реалізовати поведінковий патерн Iterator, Використовуючи мову програмування Typescript. Відповідно до структури наведеної нище.

### Directory Structure

```
├── exam
│   ├── src
│   │   ├── behavioral
│   │   │   ├── Iterator
│   ├── examples
│   ├── .editorconfig
│   ├── .gitignore
│   ├── package.json
│   ├── README.md
└──

```
## Test 14:

> Реалізовати поведінковий патерн Command, Використовуючи мову програмування Typescript. Відповідно до структури наведеної нище.

### Directory Structure

```
├── exam
│   ├── src
│   │   ├── behavioral
│   │   │   ├── Command
│   ├── examples
│   ├── .editorconfig
│   ├── .gitignore
│   ├── package.json
│   ├── README.md
└──

```
## Test 15:

> Реалізовати поведінковий патерн Mediator, Використовуючи мову програмування Typescript. Відповідно до структури наведеної нище.

### Directory Structure

```
├── exam
│   ├── src
│   │   ├── behavioral
│   │   │   ├── Mediator
│   ├── examples
│   ├── .editorconfig
│   ├── .gitignore
│   ├── package.json
│   ├── README.md
└──

```
## Test 16:

> Реалізовати поведінковий патерн State, Використовуючи мову програмування Typescript. Відповідно до структури наведеної нище.

### Directory Structure

```
├── exam
│   ├── src
│   │   ├── behavioral
│   │   │   ├── State
│   ├── examples
│   ├── .editorconfig
│   ├── .gitignore
│   ├── package.json
│   ├── README.md
└──

```

## Test 17:

> Продемонструвати розуміння та застусування одного із SOLID принципів на приктиці, демонструючи антипатер та найкращі практики з метою створити гнучку, масштабовану та чисту архітектуру. А саме Single Responsibility Principe, використовуючи мову програмування Typescript. Відповідно до структури наведеної нище.

### Directory Structure

```
├── exam
│   ├── src
│   │   ├── SRP 
│   │   │   ├── antipattern
│   │   │   ├── refactored
│   │   │   │
│   ├── .editorconfig
│   ├── .gitignore
│   ├── package.json
│   ├── README.md
└──

```
## Test 18:

> Продемонструвати розуміння та застусування одного із SOLID принципів на приктиці, демонструючи антипатер та найкращі практики з метою створити гнучку, масштабовану та чисту архітектуру. А саме Open Close Principe, використовуючи мову програмування Typescript. Відповідно до структури наведеної нище.

### Directory Structure

```
├── exam
│   ├── src
│   │   ├── OCP 
│   │   │   ├── antipattern
│   │   │   ├── refactored
│   │   │   │
│   ├── .editorconfig
│   ├── .gitignore
│   ├── package.json
│   ├── README.md
└──

```
## Test 19:

> Продемонструвати розуміння та застусування одного із SOLID принципів на приктиці, демонструючи антипатер та найкращі практики з метою створити гнучку, масштабовану та чисту архітектуру. А саме Liskov Substitution Principe, використовуючи мову програмування Typescript. Відповідно до структури наведеної нище.

### Directory Structure

```
├── exam
│   ├── src
│   │   ├── LSP 
│   │   │   ├── antipattern
│   │   │   ├── refactored
│   │   │   │
│   ├── .editorconfig
│   ├── .gitignore
│   ├── package.json
│   ├── README.md
└──

```
## Test 20:

> Продемонструвати розуміння та застусування одного із SOLID принципів на приктиці, демонструючи антипатер та найкращі практики з метою створити гнучку, масштабовану та чисту архітектуру. А саме Interface Segregation Principe, використовуючи мову програмування Typescript. Відповідно до структури наведеної нище.

### Directory Structure

```
├── exam
│   ├── src
│   │   ├── ISP 
│   │   │   ├── antipattern
│   │   │   ├── refactored
│   │   │   │
│   ├── .editorconfig
│   ├── .gitignore
│   ├── package.json
│   ├── README.md
└──

```
## Test 21:

> Продемонструвати розуміння та застусування одного із SOLID принципів на приктиці, демонструючи антипатер та найкращі практики з метою створити гнучку, масштабовану та чисту архітектуру. А саме Dependency Inversion Principe, використовуючи мову програмування Typescript. Відповідно до структури наведеної нище.

### Directory Structure

```
├── exam
│   ├── src
│   │   ├── DIP 
│   │   │   ├── antipattern
│   │   │   ├── refactored
│   │   │   │
│   ├── .editorconfig
│   ├── .gitignore
│   ├── package.json
│   ├── README.md
└──

```
## Test 22:

### Directory Structure
> Продемонструвати розуміння Event-Driven архітектури. А саме налаштувати базової конфігурацію сервісу MQTT-брокер Mosquitto, розгорнувши два веб-сервіси на HTML/JS для обміну динамічними повідомленнями в реальному часі. Продемонстровано успішну крос-протокольну взаємодію між браузерними клієнтами та Postman. Відповідно до структури наведеної нище.

```
├── exam
│   ├── src
│   │   ├── web1 
│   │   │   ├── index.html
│   │   ├── web2 
│   │   │   ├── index.html  
│   ├── <mqtt>.conf  
│   ├── docker-compose.yml
│   ├── .editorconfig
│   ├── .gitignore
│   ├── package.json
│   ├── README.md
└──

```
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
│   ├── <message>.conf  
│   ├── docker-compose.yml
│   ├── .editorconfig
│   ├── .gitignore
│   ├── package.json
│   ├── README.md
└──

```

## Test 24:

### Directory Structure
> Продемонструвати розуміння Event-Driven архітектури. А саме налаштувати базової конфігурацію сервісу MQTT-брокера HiveMQ, розгорнувши два веб-сервіси на HTML/JS для обміну динамічними повідомленнями в реальному часі. Продемонстровано успішну крос-протокольну взаємодію між браузерними клієнтами та Postman. Відповідно до структури наведеної нище.

```
├── exam
│   ├── src
│   │   ├── web1 
│   │   │   ├── index.html
│   │   ├── web2 
│   │   │   ├── index.html  
│   ├── <message>.conf  
│   ├── docker-compose.yml
│   ├── .editorconfig
│   ├── .gitignore
│   ├── package.json
│   ├── README.md
└──

```
