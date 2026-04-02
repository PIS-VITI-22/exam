import express, { Request, Response } from 'express';
import cors from 'cors';
import path from 'path';
import * as mqtt from 'mqtt';

// __dirname is provided globally by Node.js in CommonJS
// We just need to reference the correct path for static files

const app = express();
const PORT = 3000;
const PORT_WEB2 = 3001;

app.use(cors());
app.use(express.json());

// Змінні для відслідження MQTT клієнтів
interface ClientInfo {
  id: string;
  connected: boolean;
  subscriptions: string[];
  messages: {
    sent: number;
    received: number;
  };
}

const clients: Map<string, ClientInfo> = new Map();
let mqttBrokerConnected = false;

// Налаштування MQTT брокера для моніторингу
const mqttClient = mqtt.connect('mqtt://hivemq:1883', {
  clientId: 'admin-monitor',
  clean: true,
});

mqttClient.on('connect', () => {
  mqttBrokerConnected = true;
  console.log('✅ Admin MQTT Client підключений до брокера');
  mqttClient.subscribe('$SYS/broker/clients/#', (err: any) => {
    if (err) {
      console.error('❌ Помилка підписки на системні теми:', err);
    }
  });
});

mqttClient.on('error', (err: any) => {
  mqttBrokerConnected = false;
  console.error('❌ Помилка MQTT:', err);
});

// API маршрути
app.get('/api/health', (req: Request, res: Response) => {
  res.json({
    status: 'Ok',
    timestamp: new Date().toISOString(),
    mqtt_broker: mqttBrokerConnected ? '✅ Connected' : '❌ Disconnected',
  });
});

app.get('/api/broker/info', (req: Request, res: Response) => {
  res.json({
    broker: 'Mosquitto MQTT',
    protocol: 'MQTT v3.1.1',
    port: 1883,
    websocket_port: 9001,
    status: mqttBrokerConnected ? 'connected' : 'disconnected',
    clients_count: clients.size,
  });
});

app.get('/api/clients', (req: Request, res: Response) => {
  const clientsList = Array.from(clients.values());
  res.json({
    count: clientsList.length,
    clients: clientsList,
  });
});

app.post('/api/publish', (req: Request, res: Response) => {
  const { topic, message, qos } = req.body;

  if (!topic || !message) {
    return res.status(400).json({ error: 'Topic and message are required' });
  }

  if (!mqttBrokerConnected) {
    return res.status(503).json({ error: 'MQTT broker is not connected' });
  }

  mqttClient.publish(topic, message, { qos: qos || 1 }, (err: any) => {
    if (err) {
      res.status(500).json({ error: 'Failed to publish message' });
    } else {
      res.json({
        success: true,
        message: 'Message published successfully',
        topic,
        qos: qos || 1,
        timestamp: new Date().toISOString(),
      });
    }
  });
});

// Обслуговування статичних файлів
const web1Path = path.join(process.cwd(), 'dist/web/web1');
const web2Path = path.join(process.cwd(), 'dist/web/web2');
app.use('/web1', express.static(web1Path));
app.use('/web2', express.static(web2Path));

// Основна сторінка
app.get('/', (req, res) => {
  res.send(`: Request, res: Response
    <!DOCTYPE html>
    <html lang="uk">
    <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>HiveMQ Event-Driven Architecture</title>
      <style>
        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
        }
        body {
          font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          min-height: 100vh;
          display: flex;
          justify-content: center;
          align-items: center;
          padding: 20px;
        }
        .container {
          background: white;
          border-radius: 10px;
          box-shadow: 0 10px 40px rgba(0, 0, 0, 0.3);
          padding: 40px;
          max-width: 800px;
          text-align: center;
        }
        h1 {
          color: #667eea;
          margin-bottom: 20px;
          font-size: 32px;
        }
        .description {
          color: #666;
          margin-bottom: 30px;
          line-height: 1.6;
        }
        .services {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 20px;
          margin: 30px 0;
        }
        .service {
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          color: white;
          padding: 20px;
          border-radius: 8px;
          text-decoration: none;
          transition: transform 0.3s;
        }
        .service:hover {
          transform: translateY(-5px);
        }
        .service:nth-child(2) {
          background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%);
        }
        .service h2 {
          margin-bottom: 10px;
          font-size: 24px;
        }
        .info-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 20px;
          margin: 30px 0;
        }
        .info-card {
          background: #f5f5f5;
          padding: 15px;
          border-radius: 5px;
          border-left: 4px solid #667eea;
        }
        .info-card h3 {
          color: #667eea;
          margin-bottom: 8px;
        }
        .info-card p {
          color: #666;
          font-size: 14px;
        }
        .status {
          margin: 20px 0;
          padding: 15px;
          background: #e8f5e9;
          border-left: 4px solid #4caf50;
          border-radius: 5px;
        }
        .status.error {
          background: #ffebee;
          border-left-color: #f44336;
        }
      </style>
    </head>
    <body>
      <div class="container">
        <h1>📡 Event-Driven Architecture with HiveMQ</h1>
        <div class="description">
          Демонстрація Event-Driven архітектури з використанням HiveMQ MQTT брокера.
          Два веб-сервіси обмінюються динамічними повідомленнями в реальному часі.
        </div>

        <div class="status" id="status">
          ✅ MQTT Broker: Connected
        </div>

        <div class="services">
          <a href="/web1" class="service">
            <h2>🌐 Web Service 1</h2>
            <p>MQTT Client (WebSocket)</p>
          </a>
          <a href="/web2" class="service">
            <h2>🌐 Web Service 2</h2>
            <p>MQTT Client (WebSocket)</p>
          </a>
        </div>

        <div class="info-grid">
          <div class="info-card">
            <h3>📊 Брокер</h3>
            <p><strong>HiveMQ</strong></p>
            <p>MQTT v3.1.1</p>
            <p>Порт: 1883, WebSocket: 8080</p>
          </div>
          <div class="info-card">
            <h3>🔧 Технології</h3>
            <p>TypeScript, Node.js, Express</p>
            <p>MQTT.js, Docker</p>
          </div>
          <div class="info-card">
            <h3>📚 API</h3>
            <p><a href="/api/health">/api/health</a></p>
            <p><a href="/api/broker/info">/api/broker/info</a></p>
          </div>
          <div class="info-card">
            <h3>⚙️ Конфігурація</h3>
            <p>Docker Compose</p>
            <p>HiveMQ Dashboard: 8888</p>
          </div>
        </div>
      </div>

      <script>
        async function checkStatus() {
          try {
            const response = await fetch('/api/health');
            const data = await response.json();
            const statusEl = document.getElementById('status');
            statusEl.textContent = '✅ MQTT Broker: ' + data.mqtt_broker;
            statusEl.className = 'status';
          } catch (err) {
            const statusEl = document.getElementById('status');
            statusEl.textContent = '❌ MQTT Broker: Disconnected';
            statusEl.className = 'status error';
          }
        }
        checkStatus();
        setInterval(checkStatus, 5000);
      </script>
    </body>
    </html>
  `);
});

// Запуск серверів
app.listen(PORT, () => {
  console.log(`🚀 Web Server 1 запущений на http://localhost:${PORT}`);
  console.log(`📡 MQTT WebSocket доступний на ws://localhost:8080/mqtt`);
});

// Другий сервер для Web Service 2 (необов'язково, можна обслуговувати з одного серверу)
const app2 = express();
app2.use(cors());
app2.use(express.static(path.join(__dirname, '../dist/web')));

app2.listen(PORT_WEB2, () => {
  console.log(`🚀 Web Server 2 запущений на http://localhost:${PORT_WEB2}`);
});

// Graceful shutdown
process.on('SIGINT', () => {
  console.log('\n🛑 Завершення роботи...');
  mqttClient.end();
  process.exit(0);
});
