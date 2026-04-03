// Настройки для без-Docker запуску та зовнішніх брокерів
window.brokerConfig = {
  rabbit: {
    name: 'RabbitMQ',
    wsUrl: 'ws://localhost:15674/ws',
    username: 'guest',
    password: 'guest',
    queue: '/queue/rabbit-test2',
    connectionDescription: 'RabbitMQ Web-STOMP (ws://localhost:15674/ws)'
  },
  activemq: {
    name: 'ActiveMQ',
    wsUrl: 'ws://localhost:61614/stomp',
    username: 'admin',
    password: 'admin',
    queue: '/queue/activemq-test3',
    connectionDescription: 'ActiveMQ STOMP WebSocket (ws://localhost:61614/stomp)'
  }
};
