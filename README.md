# pz-MQTT

Виконання практичного завдання з протоколу MQTT

## Мета завдання
Ознайомитися з протоколом MQTT, розгорнути MQTT-брокер та продемонструвати публікацію та підписку на повідомлення.

## Структура проєкту
pz-MQTT/
├── broker/
│   ├── docker-compose.yml
│   └── mosquitto.conf
├── screenshots/
│   ├── docker-ps.png
│   ├── mqtt-explorer-subscribe.png
│   ├── mqtt-explorer-publish.png
│   └── ...
├── README.md
└── .gitignore
text## Використані технології
- **MQTT-брокер**: Eclipse Mosquitto
- **Контейнеризація**: Docker + Docker Compose
- **Клієнт**: MQTT Explorer + mosquitto_pub / mosquitto_sub

## Запуск MQTT-брокера

Перейдіть у папку `broker` та виконайте команди:

```bash
# Запуск брокера
docker compose up -d

# Перевірка роботи контейнера
docker ps
Налаштування
Файл broker/docker-compose.yml:
YAMLservices:
  mosquitto:
    image: eclipse-mosquitto:latest
    container_name: mqtt-broker
    restart: unless-stopped
    ports:
      - "1883:1883"
      - "9001:9001"
    volumes:
      - ./mosquitto.conf:/mosquitto/config/mosquitto.conf:ro
      - mosquitto_data:/mosquitto/data
      - mosquitto_log:/mosquitto/log
    networks:
      - mqtt_network

volumes:
  mosquitto_data:
  mosquitto_log:

networks:
  mqtt_network:
    driver: bridge
Файл broker/mosquitto.conf:
conflistener 1883
allow_anonymous true

log_dest file /mosquitto/log/mosquitto.log
log_type all
log_timestamp true

persistence true
persistence_location /mosquitto/data/
Демонстрація роботи
1. Підписка (Subscribe)
Використовуючи MQTT Explorer або команду:
Bashdocker run --rm -it --network host eclipse-mosquitto:latest mosquitto_sub -h 127.0.0.1 -t test/#
2. Публікація (Publish)
Bashdocker run --rm -it --network host eclipse-mosquitto:latest mosquitto_pub -h 127.0.0.1 -t test/myfirst -m "Привіт! Це тестове повідомлення"
Скріншоти

Знімок екрана 2026-05-07 135343.png — запущений контейнер
Знімок екрана 2026-05-07 135802.png — підключення та робота в MQTT Explorer
Знімок екрана 2026-05-07 135718.png — демонстрація Pub/Sub

Висновок
У ході виконання практичного завдання було успішно розгорнуто MQTT-брокер Mosquitto за допомогою Docker, налаштовано конфігурацію та продемонстровано роботу протоколу MQTT (Publish/Subscribe).