# EMQX Event-Driven Demo — Test 23

## 📁 Структура файлів
- src/web1/index.html
- src/web2/index.html
- message.conf
- docker-compose.yml
- .editorconfig
- .gitignore
- package.json
- README.md

## 🛠️ Установка та запуск
1. Відкрити термінал у `c:\Users\levka\Desktop\111\exam`
2. Запустити: `docker compose up -d`
3. Переконатися, що EMQX запущено:
   - Менеджмент: http://localhost:18083
   - MQTT TCP: localhost:1883
   - MQTT WS: localhost:8083
   - Веб клієнти: http://localhost:8081

## 🌐 Перевірка роботи клієнтів
1. Відкрити у браузері:
   - http://localhost:8081/web1/index.html
   - http://localhost:8081/web2/index.html
2. У web1 написати та надіслати message на тему `exam/chat`.
3. У web2 побачити отримане message.
4. Повторити навпаки (web2 -> web1).

## 🔁 Cross-protocol (Postman)
1. У Postman створити MQTT-connection:
   - TCP: `mqtt://localhost:1883`
   - WS: `ws://localhost:8083/mqtt`
2. Subscribe на тему `exam/chat`.
3. Publish у ту саму тему.
4. Перевірити, що повідомлення з’явилося у обох браузерних сторінках.

## 🧹 Додатково (localhost)
1. `npm install`
2. `npm run start`
3. Відкрити:
   - http://localhost:8080/web1/index.html
   - http://localhost:8080/web2/index.html

## 📝 Примітка
Файли зроблені саме під Test 23 (EMQX + 2 HTML/JS клієнти + Postman).
