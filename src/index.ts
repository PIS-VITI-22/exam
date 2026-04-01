import express from 'express';
import { Kafka } from 'kafkajs';
import mqtt from 'mqtt';
import path from 'path';

const app = express();
app.use(express.json());

app.use('/web1', express.static(path.join(__dirname, 'web1')));
app.use('/web2', express.static(path.join(__dirname, 'web2')));

const kafka = new Kafka({
  clientId: 'exam-bridge',
  brokers: ['localhost:9092']
});
const producer = kafka.producer();
const consumer = kafka.consumer({ groupId: 'exam-group' });

const mqttClient = mqtt.connect('mqtt://localhost:1883');

const run = async () => {
  await producer.connect();
  await consumer.connect();
  await consumer.subscribe({ topic: 'exam-events', fromBeginning: true });

  await consumer.run({
    eachMessage: async ({ message }) => {
      const msg = message.value?.toString() || '';
      console.log(`[Kafka -> MQTT] Пересилаю: ${msg}`);
      mqttClient.publish('web/updates', msg);
    },
  });

  app.post('/api/event', async (req, res) => {
    const { payload } = req.body;
    
    await producer.send({
      topic: 'exam-events',
      messages: [{ value: JSON.stringify(payload) }],
    });
    
    console.log(`[Postman -> Kafka] Отримано: ${JSON.stringify(payload)}`);
    res.json({ success: true, message: 'Подія відправлена в Kafka' });
  });

  app.listen(3000, () => {
    console.log('🚀 Сервер запущено на http://localhost:3000');
    console.log('👉 Клієнт 1: http://localhost:3000/web1');
    console.log('👉 Клієнт 2: http://localhost:3000/web2');
  });
};

run().catch(console.error);
