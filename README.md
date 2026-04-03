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
# Practical Task: Event-Driven Architecture with Kafka

## About the project

In this practical task I implemented a basic **Event-Driven Architecture** using **Apache Kafka**.

The project includes:
- **Kafka broker**
- **message-service** on Node.js
- **two web pages**: `web1` and `web2`
- message exchange in real time
- API testing through **Postman**

## What is implemented

In this work I implemented:
- deployment of **Kafka** in Docker
- configuration of a **message-service** for sending and receiving messages
- two web clients for communication between users
- message delivery through **Kafka**
- real-time updates through **WebSocket**
- API endpoints for testing with **Postman**

## How the system works

The system works as follows:

- `web1` or `web2` sends a message to `message-service`
- `message-service` publishes the message to **Kafka**
- Kafka delivers the message back to the service consumer
- the service sends the message to all connected browser clients through **WebSocket**
- messages appear in both web pages in real time

## Main features

The project demonstrates:
- communication between two browser clients
- message exchange through Kafka
- real-time chat updates
- cross-protocol interaction between browser clients and Postman
- simple API for sending and viewing messages

## Technologies used

- Apache Kafka
- Node.js
- Express
- KafkaJS
- WebSocket
- HTML / JavaScript
- Docker Compose
- Nginx
- Postman

## Result

As a result, I created a working system where two web clients can exchange messages through Kafka, and the same system can also be tested through Postman.