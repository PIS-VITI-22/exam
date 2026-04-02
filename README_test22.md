# Test 22 - MQTT Mosquitto + Web1/Web2 (event-driven)

Це повний робочий приклад для завдання `Test 22`.

## Мета
- Покрити Event-Driven архітектуру.
- Налаштувати MQTT брокер Mosquitto.
- Запустити два веб-клієнти (HTML/JS) для обміну повідомленнями в реальному часі.
- Показати крос-протокольну взаємодію:
  - браузер (WebSocket MQTT)
  - Postman (MQTT TCP)

## Структура проєкту
```
exam/
  ├─ src/
  │   ├─ web1/index.html
  │   └─ web2/index.html
  ├─ mosquitto.conf
  ├─ docker-compose.yml
  ├─ .editorconfig
  ├─ .gitignore
  ├─ package.json
  ├─ README.md
  └─ README_test22.md (цей файл)
```

## Що зроблено
1. `mosquitto.conf`
   - listener MQTT TCP на 1883
   - listener WebSocket MQTT на 9001
   - `allow_anonymous true` (для простоти локального тесту)

2. `docker-compose.yml`
   - `mosquitto` контейнер з портами 1883 і 9001
   - `web1` на `nginx` в порту 8081
   - `web2` на `nginx` в порту 8082

3. `src/web1/index.html` і `src/web2/index.html`
   - Paho MQTT WebSocket client
   - Топік: `exam/chat`
   - Кнопки:
     - "Підключитися" / "Відключитися"
     - "Надіслати" (send)
   - Журнал повідомлень у `<div id="messages">`

4. `package.json` (додано для локального веб-сервера, якщо потрібно інший варіант):
   - `npm run start` -> `http-server ./src -p 8080`

## Запуск (мінімальний)
1. Відкрити термінал у папці `exam`.
2. Запустити:
   - `docker compose up -d`
3. Перевірити, що сервіси живі:
   - `docker compose ps` (має мати `mosquitto`, `exam-web1`, `exam-web2`)

4. Відкрити браузери:
   - `http://localhost:8081` (web1)
   - `http://localhost:8082` (web2)

5. Тест:
   - У web1 додати повідомлення та надіслати.
   - Воно має з'явитися у web2 (і навпаки).

## Postman (крос-протокольна взаємодія)
1. В Postman створити новий MQTT запит.
2. Встановити з'єднання: `localhost:1883`.
3. Підписатися на `exam/chat`.
4. Надіслати повідомлення.
5. Перевірити прийом у web1/web2.

## Додаткові перевірки
- Запустити `docker logs exam-mosquitto` для відстеження підключень.
- Запустити `docker compose down` для завершення.

## Рекомендації по продуктивності
- Для продакшну обов'язково змінити `allow_anonymous false` та додати ACL:
  - `password_file`, `acl_file`.
- Додати `persistence true` та `persistence_location`.
- Використовувати `tls` для `1883` і `9001`.

---

### Пояснення архітектури (кроки)
1. HTTP UI (статичні HTML) рендеряться Nginx.
2. Клієнти через MQTT-over-WebSocket (порт 9001) підключаються до Mosquitto.
3. Коли користувач надсилає повідомлення, брокер ретранслює його на топік `exam/chat`.
4. Інший клієнт отримує повідомлення моментально.
5. Postman підключається класичним MQTT TCP (1883), підписується на той же топік, і також бере участь в обміні.

---